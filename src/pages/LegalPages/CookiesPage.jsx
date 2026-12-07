import React from "react";
import { Link } from "react-router-dom";

const CookiesPage = () => {
  return (
    <section className="max-w-4xl mx-auto px-4 md:px-8 py-12 md:py-16 font-inter text-[#000000]">
      <h1 className="font-bold text-[#E6B220] text-[28px] md:text-[42px] leading-[120%] mb-2">
        Cookie Policy
      </h1>
      <p className="text-sm text-[#6D6D6D] mb-8">
        Gandom AB (Org. nr: 559430-0781) &bull; Stockholm, Sweden
      </p>

      <div className="space-y-6 text-[14px] md:text-[16px] leading-[165%] bg-[#FAF8F5] p-6 md:p-10 rounded-[20px] border border-[#EBEBEB] shadow-sm">
        <div>
          <h2 className="font-bold text-[18px] md:text-[22px] mb-2">1. What Are Cookies?</h2>
          <p>
            Cookies and browser local storage are small files stored on your device when you visit
            a website. They help the website remember your cart items, session state, and checkout
            details.
          </p>
        </div>

        <div>
          <h2 className="font-bold text-[18px] md:text-[22px] mb-2">2. Types of Cookies We Use</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Strictly Necessary Cookies &amp; Storage:</strong> Required for core site
              functionality such as keeping items in your shopping cart, managing guest or
              logged-in checkout sessions, and remembering your selected language in browser
              storage.
            </li>
            <li>
              <strong>Payment Provider Cookies (Stripe):</strong> Used by Stripe during checkout
              to prevent fraud and securely complete Card or Swish transactions.
            </li>
          </ul>
          <p>
            We use a manually maintained English and Swedish translation list. The site does not
            load Google Translate or send your page content to a translation service.
          </p>
        </div>

        <div>
          <h2 className="font-bold text-[18px] md:text-[22px] mb-2">3. Managing Cookies</h2>
          <p>
            You can block or delete cookies at any time through your browser settings. Please note
            that disabling strictly necessary storage may prevent the shopping cart and checkout
            from working properly.
          </p>
        </div>

        <div>
          <h2 className="font-bold text-[18px] md:text-[22px] mb-2">4. Contact</h2>
          <p>
            If you have questions about our use of cookies, contact us at{" "}
            <a href="mailto:customer@gandom.se" className="text-[#426B1F] underline">
              customer@gandom.se
            </a>{" "}
            or read our{" "}
            <Link to="/privacy" className="text-[#426B1F] underline">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
};

export default CookiesPage;