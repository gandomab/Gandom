import { useState } from "react";
import { useCart } from "../../contexts/CartContext";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../../contexts/LanguageContext";
import { useUser } from "../../contexts/UserContext";
import { productService } from "../../services/api";

const OrderSummary = () => {
    const {
        totalCost,
        deliveryFee,
        freeDeliveryThreshold,
        clearCart,
        cart,
        scheduledDelivery,
        setScheduledDelivery,
    } = useCart();
    const navigate = useNavigate();
    const { translate } = useLanguage();
    const { user } = useUser();
    const [checkoutAttempted, setCheckoutAttempted] = useState(false);
    const isCartEmpty = !cart?.length;
    const hasScheduledDelivery = Boolean(scheduledDelivery?.date)
        && scheduledDelivery?.slotId !== null
        && scheduledDelivery?.slotId !== undefined
        && scheduledDelivery?.slotId !== "";

    const handleClick = () => {
        navigate("/productsPage");
        window.scrollTo(0, 0);
    };

    const [isCheckingStock, setIsCheckingStock] = useState(false);
const [stockError, setStockError] = useState("");

const handleCheckout = async () => {
    setCheckoutAttempted(true);
    setStockError("");

    if (isCartEmpty || !hasScheduledDelivery || isCheckingStock) {
        return;
    }

    setIsCheckingStock(true);

    try {
        const latestProducts = await productService.getAll();

        if (!Array.isArray(latestProducts)) {
            throw new Error("Invalid products response");
        }

        const unavailableItems = cart.filter((cartItem) => {
            const latestProduct = latestProducts.find(
                (product) =>
                    String(product.id) === String(cartItem.id)
            );

            return (
                !latestProduct ||
                latestProduct.stock_status === "out_of_stock" ||
                (
                    latestProduct.stock_quantity !== null &&
                    latestProduct.stock_quantity !== undefined &&
                    latestProduct.stock_quantity < cartItem.quantity
                )
            );
        });

        if (unavailableItems.length > 0) {
            setStockError(
                `Some items are unavailable or have insufficient stock: ${
                    unavailableItems.map(item => item.name || item.title).join(", ")
                }. Please remove them from your cart to continue.`
            );
            return;
        }

        navigate(user ? "/address" : "/login");
        window.scrollTo(0, 0);

    } catch (error) {
        console.error("Stock validation failed:", error);
        setStockError(
            "Unable to verify product availability. Please try again."
        );
    } finally {
        setIsCheckingStock(false);
    }
};

    const handleCancelOrder = () => {
        const confirmed = window.confirm(
            translate("Cancel this order? This will remove all items and your selected delivery time.")
        );

        if (!confirmed) return;

        clearCart();
        setScheduledDelivery(null);
    };

    const checkoutError = checkoutAttempted
        ? isCartEmpty
            ? "Your cart is empty. Add items before checking out."
            : !hasScheduledDelivery
                ? "Please select a delivery date and time before checking out."
                : ""
        : "";

    const cancelButtonClasses = `md:mt-2 px-8 py-2 border border-[#000000] rounded-full text-[#6D6D6D] md:text-[12px] xl:text-[24px] leading-[130%] hover:bg-gray-50 transition-colors ${
        isCartEmpty ? "cursor-not-allowed opacity-50" : ""
    }`;

    return (
        <div className="h-full flex flex-col">
            <div className="space-y-6">
                <div className="flex justify-between font-inter font-semibold text-[12px] md:text-[14px] xl:text-[20px] leading-[130%]">
                    <span>{translate("Subtotal")}</span>
                    <span>{totalCost.toFixed(2)}</span>
                </div>

                <div className="flex justify-between font-inter font-medium text-[12px] md:text-[14px] xl:text-[20px] leading-[130%]">
                    <span>{translate("Delivery fee")}</span>
                    <span>
                        {isCartEmpty
                            ? "-"
                            : deliveryFee === 0
                                ? translate("Free")
                                : `${deliveryFee.toFixed(2)} SEK`}
                    </span>
                </div>

                <div className="pt-6 border-t border-gray-50">
                    <div className="flex justify-between items-center md:block">
                        <p className="font-inter font-semibold text-[14px] md:text-[16px] xl:text-[24px] leading-[130%]">
                            {translate("Estimated Total")}
                        </p>
                        <p className="font-inter font-semibold text-[14px] md:text-[16px] xl:text-[24px] leading-[130%]">
                            {(totalCost + deliveryFee).toFixed(2)} SEK
                        </p>
                    </div>
                    <p className="font-inter font-medium text-[10px] md:text-[12px] xl:text-[16px] text-gray-500 leading-[130%] mt-1 md:mt-2">
                        {translate("Tax Included")}
                    </p>
                    <p className="font-inter font-normal text-[9px] md:text-[11px] xl:text-[14px] text-gray-400 leading-[130%] mt-1 md:mt-2">
                        {translate(`Standard delivery is 50 SEK. Delivery is free on orders over ${freeDeliveryThreshold} SEK.`)}
                    </p>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-200">
                    <p className="font-inter font-semibold text-[12px] md:text-[14px] mb-2">
                        {translate("Scheduled Delivery")}
                    </p>

                    {scheduledDelivery ? (
                        <div className="text-gray-600 text-[12px] md:text-[14px]">
                            <p>{scheduledDelivery.formattedDate}</p>
                            <p>{scheduledDelivery.slotLabel}</p>
                        </div>
                    ) : (
                        <p className="text-gray-400 text-[12px] md:text-[14px]">
                            {translate("Please select a delivery date and time.")}
                        </p>
                    )}
                </div>
            </div>

            {(checkoutError || stockError) && (
                <p role="alert" className="mt-4 text-[#CC0000] text-[12px] md:text-[14px]">
                    {stockError || translate(checkoutError)}
                </p>
            )}

            <div className="mt-auto pt-6 md:pt-20 md:pb-20">
                <div className="flex justify-between items-start w-full md:hidden">
                    <button
                        onClick={handleClick}
                        className="text-[#0C8CE9] font-normal text-[10px] leading-[130%] hover:underline mt-2"
                    >
                        {translate("Continue shopping")}
                    </button>
                    <div className="flex flex-col gap-3">
                        <button
                            disabled={isCartEmpty || !hasScheduledDelivery || isCheckingStock}
                            className={`w-[110px] bg-[#E6B220] hover:opacity-90 transition text-[#F2EDE0] py-2 border border-transparent rounded-full font-inter font-semibold text-[10px] leading-[130%] ${
                                isCartEmpty || !hasScheduledDelivery || isCheckingStock
                                    ? "cursor-not-allowed opacity-50"
                                    : ""
                            }`}
                            onClick={handleCheckout}
                        >
                            {isCheckingStock ? "Checking..." : translate("Checkout")}
                        </button>

                        <button
                            disabled={isCartEmpty}
                            onClick={handleCancelOrder}
                            className={`w-[110px] py-2 border border-[#000000] rounded-full text-[#6D6D6D] font-inter font-normal text-[10px] leading-[130%] hover:bg-gray-50 transition-colors ${
                                isCartEmpty ? "cursor-not-allowed opacity-50" : ""
                            }`}
                        >
                            {translate("Cancel Order")}
                        </button>
                    </div>
                </div>

                <div className="hidden md:flex flex-col items-center gap-4">
                    <button
                        disabled={isCartEmpty || !hasScheduledDelivery || isCheckingStock}
                        className={`w-full bg-[#E6B220] hover:opacity-90 transition text-[#F2EDE0] py-4 rounded-2xl font-inter font-semibold md:text-[20px] lg:text-[36px] leading-[130%] ${
                            isCartEmpty || !hasScheduledDelivery || isCheckingStock
                                ? "cursor-not-allowed opacity-50"
                                : ""
                        }`}
                        onClick={handleCheckout}
                    >
                        {isCheckingStock ? "Checking..." : translate("Checkout")}
                    </button>

                    <button
                        onClick={handleClick}
                        className="text-[#0C8CE9] font-normal md:text-[12px] xl:text-[24px] leading-[130%] hover:underline"
                    >
                        {translate("Continue Shopping")}
                    </button>

                    <button
                        disabled={isCartEmpty}
                        onClick={handleCancelOrder}
                        className={cancelButtonClasses}
                    >
                        {translate("Cancel Order")}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default OrderSummary;
