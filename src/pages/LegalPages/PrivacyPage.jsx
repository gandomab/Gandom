import React from "react";
import { Link } from "react-router-dom";

const PrivacyPage = () => {
  return (
    <section className="max-w-4xl mx-auto px-4 md:px-8 py-12 md:py-16 font-inter text-[#000000]">
      <h1 className="font-bold text-[#E6B220] text-[28px] md:text-[42px] leading-[120%] mb-2">
        Privacy Policy
      </h1>
      <p className="text-sm text-[#6D6D6D] mb-8">
        Data Controller: Gandom AB (Org. nr: 559430-0781) &bull; Stockholm, Sweden
      </p>

      <div className="space-y-6 text-[14px] md:text-[16px] leading-[165%] bg-[#FAF8F5] p-6 md:p-10 rounded-[20px] border border-[#EBEBEB] shadow-sm">
        <div>
          <h2 className="font-bold text-[18px] md:text-[22px] mb-2">1. Overview &amp; GDPR Compliance</h2>
          <p>
            Gandom AB respects your privacy and processes personal data in accordance with the EU
            General Data Protection Regulation (GDPR) and Swedish data protection legislation.
          </p>
        </div>

        <div>
          <h2 className="font-bold text-[18px] md:text-[22px] mb-2">2. Personal Data We Collect</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>Contact &amp; Delivery Details:</strong> Name, email address, phone number,
              and delivery address within Stockholm County.
            </li>
            <li>
              <strong>Order &amp; Subscription Information:</strong> Selected dishes, dietary
              preferences, delivery time slots, and subscription inquiries.
            </li>
            <li>
              <strong>Payment Information:</strong> Processed securely through Stripe. Gandom AB
              does not store your full card details on our servers.
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-bold text-[18px] md:text-[22px] mb-2">3. Purpose &amp; Legal Basis</h2>
          <p>
            We process your data to fulfill and deliver your food orders (performance of contract),
            communicate order updates, manage customer support, and comply with Swedish bookkeeping
            and tax laws (legal obligation).
          </p>
        </div>

        <div>
          <h2 className="font-bold text-[18px] md:text-[22px] mb-2">4. Data Sharing &amp; Retention</h2>
          <p>
            We only share necessary data with trusted service providers required to operate our
            service, such as payment processors (Stripe) and delivery partners. Accounting records
            are retained as required by Swedish law (Bokföringslagen). The site does not use
            Google Translate or send page content to a third-party translation service.
          </p>
        </div>

        <div>
          <h2 className="font-bold text-[18px] md:text-[22px] mb-2">5. Your Rights</h2>
          <p>
            Under GDPR, you have the right to request access to, correction of, or deletion of
            your personal data, as well as the right to object to or restrict processing. To
            exercise your rights, contact us at{" "}
            <a href="mailto:customer@gandom.se" className="text-[#426B1F] underline">
              customer@gandom.se
            </a>
            .
          </p>
        </div>

        <div>
          <h2 className="font-bold text-[18px] md:text-[22px] mb-2">6. Cookies</h2>
          <p>
            Your English or Swedish language selection is saved in browser local storage so it
            persists between visits. For details on cookies and local storage, see our{" "}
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

export default PrivacyPage;