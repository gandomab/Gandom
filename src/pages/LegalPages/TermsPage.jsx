import React from "react";
import { Link } from "react-router-dom";

const TermsPage = () => {
  return (
    <section className="max-w-4xl mx-auto px-4 md:px-8 py-12 md:py-16 font-inter text-[#000000]">
      <h1 className="font-bold text-[#E6B220] text-[28px] md:text-[42px] leading-[120%] mb-2">
        Terms &amp; Conditions
      </h1>
      <p className="text-sm text-[#6D6D6D] mb-8">
        Gandom AB (Org. nr: 559430-0781) &bull; Stockholm, Sweden
      </p>

      <div className="space-y-6 text-[14px] md:text-[16px] leading-[165%] bg-[#FAF8F5] p-6 md:p-10 rounded-[20px] border border-[#EBEBEB] shadow-sm">
        <div>
          <h2 className="font-bold text-[18px] md:text-[22px] mb-2">1. General Information</h2>
          <p>
            These Terms and Conditions apply to all orders placed through the Gandom website
            operated by <strong>Gandom AB</strong> (Org. nr: 559430-0781), registered in
            Stockholm, Sweden. By placing an order on our website, you agree to these terms.
          </p>
        </div>

        <div>
          <h2 className="font-bold text-[18px] md:text-[22px] mb-2">2. Orders &amp; Minimum Quantities</h2>
          <p>
            Orders placed directly on the Gandom website are intended for 5 or more dishes, or
            catering orders starting from 10 dishes. For smaller orders (under 5 items), please
            order via our official Foodora page.
          </p>
        </div>

        <div>
          <h2 className="font-bold text-[18px] md:text-[22px] mb-2">3. Delivery Area &amp; Schedule</h2>
          <p>
            We currently deliver exclusively within <strong>Stockholm County (Stockholms län)</strong>.
            During checkout, you can select an available delivery date and time slot. Delivery
            fees are displayed clearly before payment confirmation.
          </p>
        </div>

        <div>
          <h2 className="font-bold text-[18px] md:text-[22px] mb-2">4. Prices &amp; Payment</h2>
          <p>
            All prices are listed in Swedish Kronor (SEK) including applicable VAT. Payments are
            processed securely via Stripe (Credit/Debit Card and Swish). An order is confirmed
            once payment has been successfully completed.
          </p>
        </div>

        <div>
          <h2 className="font-bold text-[18px] md:text-[22px] mb-2">5. Allergies &amp; Ingredients</h2>
          <p>
            Our dishes are prepared using fresh ingredients. Please check individual dish details
            for ingredients and allergens, and contact us prior to ordering if you have severe
            food allergies.
          </p>
        </div>

        <div>
          <h2 className="font-bold text-[18px] md:text-[22px] mb-2">6. Cancellations &amp; Refunds</h2>
          <p>
            Because our meals are freshly prepared to order, cancellations or changes must be
            requested as early as possible before the scheduled preparation window by contacting{" "}
            <a href="mailto:customer@gandom.se" className="text-[#426B1F] underline">
              customer@gandom.se
            </a>{" "}
            or calling{" "}
            <a href="tel:0703382691" className="text-[#426B1F] underline">
              0703382691
            </a>
            . If there is an issue with your delivery, please reach out to us immediately so we can
            resolve it.
          </p>
        </div>

        <div>
          <h2 className="font-bold text-[18px] md:text-[22px] mb-2">7. Related Policies</h2>
          <p>
            Please also review our{" "}
            <Link to="/privacy" className="text-[#426B1F] underline">
              Privacy Policy
            </Link>{" "}
            and{" "}
            <Link to="/cookies" className="text-[#426B1F] underline">
              Cookie Policy
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
};

export default TermsPage;