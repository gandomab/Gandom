import React, { useRef, useState, useMemo, useEffect } from "react";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";
import { reviews } from "../../data/customerreviewData";
import { useLanguage } from "../../contexts/LanguageContext";

// this component is for the customer reviews section on the home page
const Cards = () => {
    const scrollRef = useRef(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const { lang } = useLanguage();

    const visibleReviews = useMemo(() => {
        const seenTexts = new Set();
        const uniqueReviews = (reviews || []).filter((review) => {
            const normalizedText = (review?.text || "").trim().toLowerCase();
            if (!normalizedText || seenTexts.has(normalizedText)) {
                return false;
            }
            seenTexts.add(normalizedText);
            return true;
        });

        const currentLang = (lang || "EN").toUpperCase();
        const langFiltered = uniqueReviews.filter(
            (review) => !review.lang || review.lang.toUpperCase() === currentLang
        );

        return langFiltered.length > 0 ? langFiltered : uniqueReviews;
    }, [lang]);

    useEffect(() => {
        setActiveIndex(0);
        if (scrollRef.current) {
            scrollRef.current.scrollTo({ left: 0, behavior: "auto" });
        }
    }, [visibleReviews.length]);

    // Update the active dot based on scroll position
    const handleScroll = () => {
        if (scrollRef.current) {
            const container = scrollRef.current;

            // Edge case: scrolled all the way to the beginning (leftmost boundary)
            if (container.scrollLeft <= 5) {
                setActiveIndex(0);
                return;
            }

            // Edge case: scrolled all the way to the end (rightmost boundary)
            // Using a tolerance of 10px to account for browser subpixel rounding differences
            if (container.scrollLeft + container.clientWidth >= container.scrollWidth - 10) {
                setActiveIndex(container.children.length - 1);
                return;
            }

            // center detection
            const containerCenter = container.scrollLeft + container.offsetWidth / 2;
            let closestIndex = 0;
            let minDistance = Infinity;

            // Find which card is closest to the viewport's center
            Array.from(container.children).forEach((child, index) => {
                const childCenter = child.offsetLeft + child.offsetWidth / 2;
                const distance = Math.abs(containerCenter - childCenter);
                if (distance < minDistance) {
                    minDistance = distance;
                    closestIndex = index;
                }
            });

            setActiveIndex(closestIndex);
        }
    };

    // Scroll to a specific card when clicking a dot
    const scrollTo = (index) => {
        if (scrollRef.current && scrollRef.current.children[index]) {
            const container = scrollRef.current;
            const card = container.children[index];
            // Perfectly align card to snap-center
            const targetScrollLeft = card.offsetLeft - (container.offsetWidth - card.offsetWidth) / 2;

            container.scrollTo({
                left: targetScrollLeft,
                behavior: 'smooth',
            });
        }
    };

    return (
        <section className="w-full py-20 flex flex-col items-center">

            <h1 className="font-santa font-normal
                text-[28px] md:text-[60px] lg:text-[70px]
                leading-[150%] tracking-[-0.023em]
                text-[#E6B220] mb-4 text-center whitespace-nowrap align-middle
            ">
                What our Customers say
            </h1>

            {/* this is the scrollable container for the cards */}
            <div
                ref={scrollRef}
                onScroll={handleScroll}
                className="w-full max-w-6xl flex overflow-x-auto gap-4 md:gap-10 px-6 pb-2 snap-x snap-mandatory hide-scrollbar"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
                {/* this is the map function that maps through the reviews array and returns a card for each review */}
                {visibleReviews.map((review) => (
                    <article
                        key={review.id}
                        className="px-10 py-10 flex flex-col justify-between w-[85vw] md:w-[450px] lg:w-[609px] shrink-0 snap-center">
                        {/* this is the div that contains the stars */}
                        <div>
                            <div className="flex gap-1 text-[16px] md:text-[20px] lg:text-[24px] text-[#FFC94B] justify-center mb-6">
                                {/* this is the map function that maps through the stars array and returns a star for each star */}
                                {[...Array(5)].map((_, i) => {
                                    const starValue = i + 1;
                                    if (review.stars >= starValue) {
                                        return <FaStar key={i} />;
                                    } else if (review.stars >= starValue - 0.5) {
                                        return <FaStarHalfAlt key={i} />;
                                    } else {
                                        return <FaRegStar key={i} />;
                                    }
                                })}
                            </div>
                            {/* this is the div that contains the review text */}
                            <div className="relative flex items-start gap-4">
                                <span className="absolute -top-3 -left-1 md:-top-5 md:-left-3 lg:-top-10 lg:-left-6 
                                        text-[25px] md:text-[68px] lg:text-[112px] leading-none font-merriweather font-normal text-[#1E1E1E]">“</span>
                                <p className="text-[8px] py-2 md:py-4 lg:py-6 md:text-[14px] lg:text-[24px] text-[#1E1E1E] font-medium leading-[1.7]">
                                    {review.text}
                                </p>
                                <span className="absolute -bottom-1 -right-1 md:-bottom-5 md:-right-3 lg:-bottom-10 lg:-right-6 
                                        text-[25px] md:text-[68px] lg:text-[112px] leading-none font-merriweather font-normal text-[#1E1E1E]">”</span>
                            </div>
                        </div>
                        {/* this is the div that contains the author name */}
                        <p className="mt-6 text-center text-[8px] md:text-[14px] lg:text-[24px] text-[#1E1E1E] font-medium">
                            {review.author}
                        </p>
                    </article>
                ))}
            </div>

            {/* Pagination Dots */}
            <div className="flex justify-center items-center gap-3 mt-2">
                {visibleReviews.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => scrollTo(index)}
                        className={`transition-all duration-300 rounded-full ${activeIndex === index
                            ? "w-3 h-3 bg-gray-500"
                            : "w-3 h-3 bg-gray-300"
                            }`}
                    />
                ))}
            </div>

        </section>
    );
};

export default Cards;