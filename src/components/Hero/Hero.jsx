import React from "react";
import Cover1 from "../../assets/Images/1.Home Page/Cover1.webp";
import Covermob from "../../assets/Images/1.Home Page/Covermob.webp";
import Covertab from "../../assets/Images/1.Home Page/Covertab.webp";
import logo from "../../assets/Logo Gandom/Logo white.webp";
import { useLanguage } from "../../contexts/LanguageContext";

// this component is for the hero section on the home page
const Hero = () => {
    const { translate } = useLanguage();
    return (
        <section
            className="relative w-full h-[450px] md:h-[508px] lg:h-[731px] overflow-hidden
                            flex flex-col md:flex-row 
                            items-end md:items-center 
                            justify-end 
                            pb-2 md:pb-0 md:pr-16 
                            top-4"
        >
            <picture className="absolute inset-0 w-full h-full">
                <source media="(min-width: 1024px)" srcSet={Cover1} type="image/webp" />
                <source media="(min-width: 768px)" srcSet={Covertab} type="image/webp" />
                <img
                    src={Covermob}
                    alt="Gandom Wholesome Persian Cuisine"
                    fetchPriority="high"
                    decoding="async"
                    className="w-full h-full object-cover object-center"
                />
            </picture>

            <div className="absolute bottom-0 h-1/2 w-full bg-gradient-to-t from-[#E6B220]/65 via-[#E6B220]/10 to-transparent sm:hidden" />

            <div className="relative z-10 text-center md:text-right text-white 
                                flex flex-col items-center md:items-end w-full md:w-auto px-4 md:px-0">
                <img
                    src={logo}
                    alt="GANDOM Logo"
                    fetchPriority="high"
                    className="w-[150px] md:w-[238px] lg:w-[501px] mb-4"
                />
                <p className="text-[10px] md:text-sm lg:text-xl font-lexend">
                    {translate("Wholesome flavors, redefined.")}
                </p>
            </div>
        </section>
    );
};

export default Hero;