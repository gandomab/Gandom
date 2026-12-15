import React from "react";
import iranFlag from "../../assets/Images/3.About Us/Flags/Captura de pantalla 2025-09-24 a la(s) 13.32.40.webp";
import turkeyFlag from "../../assets/Images/3.About Us/Flags/Captura de pantalla 2025-09-24 a la(s) 13.30.42.webp";
import georgiaFlag from "../../assets/Images/3.About Us/Flags/Captura de pantalla 2025-09-24 a la(s) 13.31.13.webp";
import armeniaFlag from "../../assets/Images/3.About Us/Flags/Captura de pantalla 2025-09-24 a la(s) 13.31.24.webp";
import malaysiaFlag from "../../assets/Images/3.About Us/Flags/Captura de pantalla 2025-09-24 a la(s) 13.31.35.webp";
import thailandFlag from "../../assets/Images/3.About Us/Flags/Captura de pantalla 2025-09-24 a la(s) 13.31.44.webp";
import cambodiaFlag from "../../assets/Images/3.About Us/Flags/Captura de pantalla 2025-09-24 a la(s) 13.31.57.webp";
import vietnamFlag from "../../assets/Images/3.About Us/Flags/Captura de pantalla 2025-09-24 a la(s) 13.32.12.webp";
import kenyaFlag from "../../assets/Images/3.About Us/Flags/Captura de pantalla 2025-09-24 a la(s) 13.32.23.webp";
import africa from "../../assets/Images/3.About Us/Flags/Captura de pantalla 2025-09-24 a la(s) 13.32.39.webp";
import AboutUsHeroSection from "../../components/AboutUsHeroSection/AboutUsHeroSection";
import AboutUsMainContent from "../../components/AboutUsMainContent/AboutUsMainContent";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../../contexts/LanguageContext";

const flags = [
    iranFlag,
    turkeyFlag,
    georgiaFlag,
    armeniaFlag,
    malaysiaFlag,
    thailandFlag,
    cambodiaFlag,
    vietnamFlag,
    kenyaFlag,
    africa,
];

const AboutUsPage = () => {
    const navigate = useNavigate();
    const { translate } = useLanguage();
    const handleClick = () => {
        navigate("/");
        window.scrollTo(0, 0);
    };
    return (
        <div className="w-full">
            <section className="mt-4">
                <AboutUsHeroSection />
            </section>
            <section className="mt-4">
                <AboutUsMainContent />
            </section>
            <section className="my-4 md:my-8">
                <p className="font-inter font-semibold text-[12px] md:text-[16px] xl:text-[24px] leading-[160%] text-center mb-3">{translate("Countries through which she traveled learning the secrets of each cuisine.")}</p>
                <div className="flex flex-wrap items-center justify-center gap-2 w-[271px] h-[75px] md:w-[550px] md:h-[32px] xl:w-[752px] xl:h-[45px] mx-auto ">
                    {flags.map((flag, idx) => (
                        <img
                            key={idx}
                            src={flag}
                            alt={`flag-${idx}`}
                            className="w-[47px] h-[32px] md:w-[47px] md:h-[32px] xl:w-[65px] xl:h-[44px]"
                        />
                    ))}
                </div>
                <div className="md:hidden mt-8 w-full flex justify-end pr-4">
                    <button
                        onClick={handleClick}
                        className="w-[80px] h-[32px] bg-[#DEA401] flex justify-center items-center text-[#FFFFFF] text-[13px] font-semibold leading-[150%] tracking-[-1.1%] rounded-full">
                        {translate("Home")}
                    </button>
                </div>
            </section>

        </div>
    );
};

export default AboutUsPage;
