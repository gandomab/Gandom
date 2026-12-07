import React from "react";
import { useNavigate } from "react-router-dom";
import CoverImg from "../../assets/Images/4.Events/CoversCatering.webp";
import DiscoverMoreButton from "../DiscoverMoreButton/DiscoverMoreButton";
import { useLanguage } from "../../contexts/LanguageContext";

const EventsSection = () => {
  const navigate = useNavigate();
  const { translate } = useLanguage();

  const handleClick = () => {
    navigate("/events");
    window.scrollTo(0, 0);
  };

  return (
    <section className="w-full flex h-[208px] md:h-[326px] lg:h-[463px] mt-8 md:mt-10 lg:mt-16">
      <div className="relative w-full overflow-hidden">
        <div className="absolute inset-0 flex justify-end">
          <div className="relative w-[75%] h-full">
            <img
              src={CoverImg}
              alt="Special Promotion Cover"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-y-0 left-0 w-[45%] bg-gradient-to-r from-[#F7F3EB] to-transparent" />
          </div>
        </div>

        <div className="relative z-10 flex h-full items-center pl-14 md:pl-28 lg:pl-32 xl:pl-72">
          <div className="space-y-4 text-center">
            <h2 className="font-inter font-bold text-[#DE7202]  
                          text-[13px] md:text-[24px] lg:text-[40px] leading-[130%] tracking-[-2.3%]">
              {translate("Healthy catering for")}<br />
              {translate("every occasion")}
            </h2>
            <DiscoverMoreButton onClick={handleClick} title="Discover More" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventsSection;