import React from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../../contexts/LanguageContext";

const NotFoundPage = () => {
  const { translate } = useLanguage();
  return (
    <section className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 py-16 font-inter text-[#000000]">
      <p className="text-[48px] md:text-[72px] font-bold text-[#E6B220] leading-none mb-3">
        404
      </p>
      <h1 className="text-[22px] md:text-[32px] font-bold mb-2">
        {translate("Page Not Found")}
      </h1>
      <p className="text-[14px] md:text-[16px] text-[#6D6D6D] max-w-md mb-8">
        {translate("The page you are looking for doesn&apos;t exist or may have been moved.")}
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link
          to="/"
          className="bg-[#426B1F] text-[#F2EDE0] px-6 py-3 rounded-full text-[14px] md:text-[15px] font-medium hover:opacity-90 transition"
        >
          {translate("Back to Home")}
        </Link>
        <Link
          to="/productsPage"
          className="border border-[#426B1F] text-[#426B1F] px-6 py-3 rounded-full text-[14px] md:text-[15px] font-medium hover:bg-[#426B1F] hover:text-[#F2EDE0] transition"
        >
          {translate("Browse Dishes")}
        </Link>
      </div>
    </section>
  );
};

export default NotFoundPage;