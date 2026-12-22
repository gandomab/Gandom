import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import StripeCheckoutForm from './StripeCheckoutForm';
import { useCart } from '../../contexts/CartContext';
import { paymentService } from '../../services/api';

const getPaymentErrorMessage = (responseData) => {
    const candidates = [
        responseData?.error,
        responseData?.error?.user_message,
        responseData?.message,
        responseData?.detail,
    ];

    return candidates.find(
        (message) => typeof message === 'string' && message.trim()
    )?.trim() || "Failed to initialize payment. Please try again.";
};

const StripeWrapper = ({ selectedMethod }) => {
    const navigate = useNavigate();
    const { createdOrderId } = useCart();
    const [stripePromise, setStripePromise] = useState(null);
    const [clientSecret, setClientSecret] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const initializedOrderRef = useRef(null);

    useEffect(() => {
        if (!selectedMethod) return;

        const orderId = createdOrderId || localStorage.getItem('createdOrderId');
        if (!orderId) {
            setError("No order ID found. Please create an order first.");
            return;
        }

        const numericOrderId = parseInt(orderId, 10);
        if (Number.isNaN(numericOrderId)) {
            setError("Invalid order ID. Please create a new order.");
            return;
        }

        // Reuse already fetched clientSecret when switching between Card and Swish
        if (initializedOrderRef.current === numericOrderId && clientSecret) {
            return;
        }

        let isCancelled = false;

        const fetchPaymentDetails = async () => {
            setLoading(true);
            setError(null);

            try {
                const checkoutToken = localStorage.getItem('createdOrderCheckoutToken');
                const isGuest = !localStorage.getItem('accessToken');
                const payload = {
                    order_id: numericOrderId
                };
                if (isGuest && checkoutToken) {
                    payload.checkout_token = checkoutToken;
                }

                const data = await paymentService.createPayment(payload);
                if (!isCancelled) {
                    initializedOrderRef.current = numericOrderId;
                    setClientSecret(data.client_secret);
                    setStripePromise(() => loadStripe(data.publishable_key));
                }
            } catch (err) {
                if (!isCancelled) {
                    console.error("Failed to initialize payment details:", err.response?.data || err);
                    setError(getPaymentErrorMessage(err.response?.data));
                }
            } finally {
                if (!isCancelled) {
                    setLoading(false);
                }
            }
        };

        fetchPaymentDetails();

        return () => {
            isCancelled = true;
        };
    }, [createdOrderId, selectedMethod]);

    if (loading) {
        return (
            <div className="flex items-center justify-center p-6 text-[#E6B220] font-semibold font-inter animate-pulse">
                Initializing secure payment...
            </div>
        );
    }

    if (error) {
        return (
            <div className="text-red-600 font-medium font-inter text-center p-5 bg-red-50 border border-red-200 rounded-xl space-y-3">
                <p className="font-semibold text-[14px] md:text-[16px]">{error}</p>
                <button
                    type="button"
                    onClick={() => {
                        localStorage.removeItem('createdOrderId');
                        localStorage.removeItem('createdOrderDetails');
                        localStorage.removeItem('createdOrderCheckoutToken');
                        navigate('/address');
                        window.scrollTo(0, 0);
                    }}
                    className="bg-[#E6B220] text-[#000000] font-semibold text-[13px] md:text-[14px] px-5 py-2.5 rounded-lg hover:opacity-90 transition cursor-pointer"
                >
                    Go to Address & Create New Order
                </button>
            </div>
        );
    }

    if (!stripePromise || !clientSecret) {
        return null;
    }

    const options = {
        clientSecret: clientSecret,
        appearance: {
            theme: 'stripe',
            variables: {
                colorPrimary: '#E6B220',
                colorBackground: '#FAFAF5',
                colorText: '#000000',
                borderRadius: '15px',
            }
        },
    };

    return (
        <Elements stripe={stripePromise} options={options}>
            <StripeCheckoutForm />
        </Elements>
    );
};

export default StripeWrapper;