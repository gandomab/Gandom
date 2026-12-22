import React from "react";
import { useNavigate } from "react-router-dom";
import PayPageHeroSection from "../../components/PayPageHeroSection/PayPageHeroSection";
import PaymentOrderSummary from "../../components/PaymentOrderSummarySection/PaymentOrderSummary";
import PaymentOptions from "../../components/PaymentOptionsSection/PaymentOptions";
import { useCart } from "../../contexts/CartContext";

const PayPage = () => {
    const navigate = useNavigate();
    const { cart } = useCart();

    return (
        <div className="w-full">
            {/* Hero section for the pay page */}
            <section className="mt-4 mb-4">
                <PayPageHeroSection />
            </section>
            <section className="max-w-7xl mx-auto px-4 mt-8 mb-10">
                {cart.length === 0 ? (
                    <div className="rounded-[20px] border border-[#EBEBEB] bg-[#FAF8F5] p-8 text-center shadow-sm">
                        <h2 className="font-inter font-semibold text-[#000000] text-[20px] md:text-[28px] mb-3">
                            Your cart is empty.
                        </h2>
                        <p className="font-inter text-[#6D6D6D] text-[14px] md:text-[18px] mb-6">
                            Add items to your cart before continuing to payment.
                        </p>
                        <button
                            type="button"
                            onClick={() => navigate("/your-cart")}
                            className="rounded-full bg-[#E6B220] px-8 py-3 font-inter font-semibold text-[#000000] hover:opacity-90 transition"
                        >
                            Back to cart
                        </button>
                    </div>
                ) : (
                    <>
                        <h2 className="font-inter font-bold text-[#E6B220] text-[13px] md:text-[32px] xl:text-[64px] leading-[130%] mb-4">Review and Order</h2>
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                            {/* LEFT COLUMN: Your Order Summary */}
                            <div className="md:col-span-7 xl:col-span-6">
                                <PaymentOrderSummary />
                            </div>
                            {/* RIGHT COLUMN: Payment Options */}
                            <div className="md:col-span-5 xl:col-span-6">
                                <PaymentOptions />
                            </div>
                        </div>
                    </>
                )}
            </section>
        </div>
    );
};

export default PayPage;
