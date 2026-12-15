import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import { paymentService } from '../../services/api';
import Cover1 from "../../assets/Images/1.Home Page/Cover1.webp";
import Covermob from "../../assets/Images/1.Home Page/Covermob.webp";
import Covertab from "../../assets/Images/1.Home Page/Covertab.webp";
import logo from "../../assets/Logo Gandom/Logo white.webp";
import DiscoverMoreButton from '../../components/DiscoverMoreButton/DiscoverMoreButton';

const PaymentSuccessPage = () => {
    const navigate = useNavigate();
    const { clearCart, createdOrderId } = useCart();
    const [orderId] = useState(() => createdOrderId || localStorage.getItem('createdOrderId'));
    const [verificationState, setVerificationState] = useState('checking');
    const [retryCount, setRetryCount] = useState(0);

    useEffect(() => {
        const titles = {
            checking: 'Checking Payment — Gandom',
            paid: 'Order Confirmed — Gandom',
            missing_order: 'Payment Status — Gandom',
            not_confirmed: 'Payment Not Confirmed — Gandom',
            verification_error: 'Payment Status — Gandom',
        };
        document.title = titles[verificationState];
    }, [verificationState]);

    useEffect(() => {
        let isActive = true;

        const verifyPayment = async () => {
            if (!orderId) {
                setVerificationState('missing_order');
                return;
            }

            setVerificationState('checking');
            try {
                const payload = { order_id: orderId };
                const checkoutToken = localStorage.getItem('createdOrderCheckoutToken');
                if (!localStorage.getItem('accessToken') && checkoutToken) {
                    payload.checkout_token = checkoutToken;
                }

                const result = await paymentService.checkPaymentStatus(payload);
                if (!isActive) return;

                if (result?.is_paid === true) {
                    clearCart();
                    setVerificationState('paid');
                } else {
                    setVerificationState('not_confirmed');
                }
            } catch (error) {
                console.error('Failed to verify payment status:', error.response?.data || error);
                if (isActive) {
                    setVerificationState('verification_error');
                }
            }
        };

        verifyPayment();
        return () => {
            isActive = false;
        };
    }, [clearCart, orderId, retryCount]);

    const handleClick = () => {
        navigate("/");
        window.scrollTo(0, 0);
    };

    return (

        <section
            className="relative w-full h-[450px] md:h-[508px] lg:h-[731px] bg-cover bg-center 
                                    flex flex-row
                                    items-center 
                                    justify-end 
                                    md:pb-0 md:pr-16 
                                    top-4 mb-16
                                    bg-[image:var(--bg-mobile)] md:bg-[image:var(--bg-tablet)] lg:bg-[image:var(--bg-desktop)]"
            style={{
                '--bg-mobile': `url(${Covermob})`,
                '--bg-tablet': `url(${Covertab})`,
                '--bg-desktop': `url(${Cover1})`
            }}
        >

            <div className="relative z-10 text-right text-white 
                                        flex flex-col items-end w-auto px-4 md:px-0">

                <div className="flex flex-col items-end gap-3 md:gap-4" aria-live="polite">
                    <div className="font-inter font-bold text-[#F2EDE0] text-right text-[15px] md:text-[24px] lg:text-[34px] xl:text-[64px] leading-[130%]">
                        {verificationState === 'paid' ? (
                            <p>Thank you for <br />your purchase</p>
                        ) : verificationState === 'checking' ? (
                            <p>Checking your <br />payment...</p>
                        ) : verificationState === 'missing_order' ? (
                            <p>No order to <br />confirm</p>
                        ) : (
                            <p>Payment not <br />confirmed yet</p>
                        )}
                    </div>
                    {verificationState !== 'paid' && verificationState !== 'checking' && (
                        <p className="max-w-xl text-right text-[12px] md:text-[16px] leading-relaxed text-[#F2EDE0]">
                            {verificationState === 'missing_order'
                                ? 'We could not find an order to verify. Your cart has not been cleared.'
                                : verificationState === 'verification_error'
                                    ? 'We could not verify your payment right now. Your cart is unchanged; please try again.'
                                    : 'We’re still confirming your payment. If you’ve just paid, please wait a moment and check again. Your cart hasn’t been cleared.'}
                        </p>
                    )}
                    <div className="flex flex-wrap justify-end gap-3">
                        {(verificationState === 'not_confirmed' ||
                            verificationState === 'verification_error') && (
                            <button
                                type="button"
                                onClick={() => setRetryCount((count) => count + 1)}
                                className="rounded-lg border border-[#F2EDE0] px-5 py-2.5 text-[13px] md:text-[16px] font-semibold text-[#F2EDE0] hover:bg-white/10"
                            >
                                Check again
                            </button>
                        )}
                        {verificationState !== 'checking' && (
                            <div className="w-max">
                                <DiscoverMoreButton onClick={handleClick} title="Home Page" />
                            </div>
                        )}
                    </div>
                </div>

                <div className="flex flex-col items-end mt-16 md:mt-20 lg:mt-28 xl:mt-32">
                    <img src={logo} alt="GANDOM Logo" className="w-[126px] md:w-[170px] lg:w-[250px] xl:w-[300px] mb-2 lg:mb-4" />
                    <p className="font-inter font-bold text-[#F2EDE0] text-right text-[6px] md:text-[8px] lg:text-[12px] xl:text-[15px] leading-[120%]">
                        Wholesome flavors, redefined.
                    </p>
                </div>
            </div>
        </section >

    );
};

export default PaymentSuccessPage;
