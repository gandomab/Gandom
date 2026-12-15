import React, { useState } from "react";
import { subscriptionService } from "../../services/api";
import { useLanguage } from "../../contexts/LanguageContext";

const PLANS = [
  {
    id: "5-meals",
    name: "5 Meals / Week",
    description: "Great for busy weeks or solo meals.",
    priceNote: "Price to be confirmed",
  },
  {
    id: "10-meals",
    name: "10 Meals / Week",
    description: "Ideal for households or full-week meal prep.",
    priceNote: "Price to be confirmed",
  },
];

const STEPS = [
  {
    step: "1",
    title: "Choose a plan",
    text: "Pick a weekly meal option that fits your routine, such as 5 or 10 meals a week.",
  },
  {
    step: "2",
    title: "Pick your dishes",
    text: "Select your preferred dishes and dietary customizations for the week.",
  },
  {
    step: "3",
    title: "Get weekly delivery",
    text: "Receive your meals on a fixed delivery day, with flexibility to pause or cancel anytime.",
  },
];

const FAQS = [
  {
    q: "How does billing work right now?",
    a: "There is no automatic recurring charge yet. We collect your sign-up request and reach out directly to confirm plan details and pricing.",
  },
  {
    q: "Can I pause or cancel my subscription?",
    a: "Yes, you can pause or cancel anytime before your weekly cutoff.",
  },
  {
    q: "Is there a fixed delivery day?",
    a: "Yes, deliveries run on a set weekly schedule, which we will confirm with you when following up on your request.",
  },
];

const INITIAL_FORM_STATE = {
  name: "",
  email: "",
  phone: "",
  preferredPlan: "5 Meals / Week",
};

const SubscriptionPage = () => {
  const { translate } = useLanguage();
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handlePlanSelect = (planName) => {
    setFormData((prev) => ({ ...prev, preferredPlan: planName }));
    setSubmitted(false);
    setError("");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedPhone = formData.phone.trim();

    if (!trimmedName || !trimmedEmail || !trimmedPhone) {
      setError("Please fill in your name, email, and phone number.");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      const payload = {
        name: trimmedName,
        email: trimmedEmail,
        phone: trimmedPhone,
        preferred_plan: formData.preferredPlan,
      };

      await subscriptionService.create(payload);

      setFormData({
        ...formData,
        name: trimmedName,
        email: trimmedEmail,
        phone: trimmedPhone,
      });
      setSubmitted(true);
    } catch (err) {
      console.error("Failed to submit subscription request:", err);
      const serverMessage = err.response?.data?.detail || err.response?.data?.message;
      setError(serverMessage || "Could not submit your request right now. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM_STATE);
    setSubmitted(false);
    setError("");
  };

  return (
    <main className="w-full max-w-[1200px] mx-auto px-4 md:px-10 py-12 space-y-16 font-inter text-black">
      {/* 1. Heading */}
      <section className="text-center space-y-3">
        <h1 className="text-3xl md:text-5xl font-bold leading-tight">
          {translate("Eat Better Every Week")}
        </h1>
        <p className="text-sm md:text-lg text-gray-600 max-w-2xl mx-auto">
          {translate("Simple weekly meal plans with a fixed delivery day and the freedom to pause or cancel anytime.")}
        </p>
      </section>

      {/* 2. How It Works (3 Steps) */}
      <section className="space-y-6">
        <h2 className="text-2xl md:text-3xl font-bold text-center">
          {translate("How It Works")}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STEPS.map((item) => (
            <div
              key={item.step}
              className="border border-gray-200 rounded-2xl p-6 space-y-2 bg-white shadow-sm"
            >
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#E6B220] text-white font-bold text-sm">
                {item.step}
              </span>
              <h3 className="text-lg font-bold">{translate(item.title)}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{translate(item.text)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Plan Options */}
      <section className="space-y-6">
        <div className="text-center space-y-1">
          <h2 className="text-2xl md:text-3xl font-bold">{translate("Plan Options")}</h2>
          <p className="text-sm text-gray-600">
            {translate("Fixed delivery day • Pause or cancel anytime • Prices to be confirmed")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PLANS.map((plan) => {
            const isSelected = formData.preferredPlan === plan.name;
            return (
              <div
                key={plan.id}
                role="button"
                tabIndex={0}
                onClick={() => handlePlanSelect(plan.name)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handlePlanSelect(plan.name);
                  }
                }}
                className={`cursor-pointer rounded-2xl p-6 border-2 transition-all space-y-3 ${
                  isSelected
                    ? "border-[#E6B220] bg-[#E6B220]/5"
                    : "border-gray-200 bg-white hover:border-gray-300"
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold">{translate(plan.name)}</h3>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-gray-100 text-gray-700">
                    {translate(plan.priceNote)}
                  </span>
                </div>
                <p className="text-sm text-gray-600">{translate(plan.description)}</p>
                <ul className="text-sm text-gray-700 space-y-1 pt-1">
                  <li>{translate("• Fixed weekly delivery day")}</li>
                  <li>{translate("• Pause or cancel anytime")}</li>
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Short FAQ */}
      <section className="space-y-6">
        <h2 className="text-2xl md:text-3xl font-bold text-center">{translate("FAQ")}</h2>
        <div className="space-y-4 max-w-3xl mx-auto">
          {FAQS.map((faq) => (
            <div
              key={faq.q}
              className="border border-gray-200 rounded-xl p-5 bg-white space-y-1.5"
            >
              <h3 className="font-bold text-base">{translate(faq.q)}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{translate(faq.a)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Sign-Up Form */}
      <section
        id="subscription-form"
        className="max-w-xl mx-auto border border-gray-200 rounded-2xl p-6 md:p-8 bg-white shadow-sm space-y-5"
      >
        <div className="space-y-1">
          <h2 className="text-2xl font-bold">{translate("Join the Weekly Subscription")}</h2>
          <p className="text-sm text-gray-600">
            {translate("Submit your details and we will contact you to confirm your plan and delivery day.")}
          </p>
        </div>

        {submitted ? (
          <div className="rounded-xl bg-green-50 border border-green-200 p-4 text-sm text-green-800 space-y-3">
            <div className="space-y-1">
              <p className="font-bold">{translate("Thank you for signing up!")}</p>
              <p>
                {translate("We received your request for")} <strong>{translate(formData.preferredPlan)}</strong> {translate("and will contact you soon.")}
              </p>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="text-xs font-semibold underline text-green-900 hover:opacity-80 cursor-pointer"
            >
              {translate("Submit another request")}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label htmlFor="sub-name" className="block text-sm font-semibold mb-1">
                {translate("Name")}
              </label>
              <input
                id="sub-name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder={translate("Your full name")}
                className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm outline-none focus:border-[#E6B220]"
              />
            </div>

            <div>
              <label htmlFor="sub-email" className="block text-sm font-semibold mb-1">
                {translate("Email")}
              </label>
              <input
                id="sub-email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm outline-none focus:border-[#E6B220]"
              />
            </div>

            <div>
              <label htmlFor="sub-phone" className="block text-sm font-semibold mb-1">
                {translate("Phone")}
              </label>
              <input
                id="sub-phone"
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+46 70 123 45 67"
                className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm outline-none focus:border-[#E6B220]"
              />
            </div>

            <div>
              <label htmlFor="sub-plan" className="block text-sm font-semibold mb-1">
                {translate("Preferred Plan")}
              </label>
              <select
                id="sub-plan"
                name="preferredPlan"
                value={formData.preferredPlan}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm outline-none focus:border-[#E6B220] bg-white"
              >
                <option value="5 Meals / Week">{translate("5 Meals / Week (Price to be confirmed)")}</option>
                <option value="10 Meals / Week">{translate("10 Meals / Week (Price to be confirmed)")}</option>
              </select>
            </div>

            {error && (
              <p role="alert" className="text-sm text-red-600">
                {translate(error)}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 rounded-[20px] bg-[#E6B220] text-white font-bold text-sm md:text-base hover:opacity-95 transition-opacity cursor-pointer disabled:opacity-60"
            >
              {translate(isSubmitting ? "Submitting..." : "Request Subscription")}
            </button>
          </form>
        )}
      </section>
    </main>
  );
};

export default SubscriptionPage;
