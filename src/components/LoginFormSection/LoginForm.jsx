import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { PiEyeLight, PiEyeSlash } from 'react-icons/pi';
import { useUser } from '../../contexts/UserContext';
import { useLanguage } from '../../contexts/LanguageContext';
import apiClient from '../../services/api';
import TransitionPopup from '../TransitionPopup/TransitionPopup';

const LoginForm = () => {
    const navigate = useNavigate();
    const { translate } = useLanguage();
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    const [isForgotMode, setIsForgotMode] = useState(false);
    const [resetEmail, setResetEmail] = useState("");
    const [resetMessage, setResetMessage] = useState("");
    const [resetError, setResetError] = useState("");
    const [isResetting, setIsResetting] = useState(false);
    const [popupInfo, setPopupInfo] = useState({ isOpen: false, title: "", message: "" });

    const emailRef = useRef(null);
    const passwordRef = useRef(null);

    const { login, setIsGuest } = useUser();

    const handleSignIn = async (e) => {
        e.preventDefault();

        const newErrors = {};

        if (!email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = "Email format is invalid";
        }

        if (!password.trim()) {
            newErrors.password = "Password is required";
        } else if (password.length < 6) {
            newErrors.password = "Password must be at least 6 characters long.";
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            if (newErrors.email && emailRef.current) emailRef.current.focus();
            else if (newErrors.password && passwordRef.current) passwordRef.current.focus();
            return;
        }

        setIsLoading(true);
try {
    await login(email, password);

    setPopupInfo({
        isOpen: true,
        title: "Welcome back!",
        message: "Login successful. Welcome to Gandom!"
    });

    setTimeout(() => {
        navigate('/');
        window.scrollTo(0, 0);
    }, 1500);

} catch (err) {

            console.error("Login error:", err);
            if (err.response?.data) {
                const data = err.response.data;
                const fieldErrors = {};
                if (data.email) fieldErrors.email = Array.isArray(data.email) ? data.email[0] : data.email;
                if (data.password) fieldErrors.password = Array.isArray(data.password) ? data.password[0] : data.password;

                const errorMessage = String(
                    data.detail || data.message || data.non_field_errors?.[0] || ""
                ).toLowerCase();

                if (
                    err.response.status === 429 ||
                    errorMessage.includes("throttle") ||
                    errorMessage.includes("rate limit") ||
                    errorMessage.includes("too many requests")
                ) {
                    fieldErrors.submit =
                        "Too many login attempts. Please wait a minute before trying again.";
                } else if (data.non_field_errors) {
                    fieldErrors.submit = Array.isArray(data.non_field_errors)
                        ? data.non_field_errors[0]
                        : data.non_field_errors;
                } else if (Object.keys(fieldErrors).length === 0) {
                    fieldErrors.submit = "Invalid email or password.";
                }
                setErrors(fieldErrors);
            } else {
                setErrors({ submit: "Invalid email or password." });
            }
        } finally {
            setIsLoading(false);
        }
    };

    const handleRegisterClick = () => {
        navigate('/register');
        window.scrollTo(0, 0);
    };

    const handleGuestClick = () => {
        setIsGuest(true);
        setPopupInfo({
            isOpen: true,
            title: "Continuing as Guest",
            message: "Going to delivery address page..."
        });
        setTimeout(() => {
            navigate('/address');
            window.scrollTo(0, 0);
        }, 1200);
    };

    const handleForgotSubmit = async (e) => {
        e.preventDefault();
        setResetMessage("");
        setResetError("");

        if (!resetEmail.trim()) {
            setResetError("Email is required");
            return;
        }
        if (!/\S+@\S+\.\S+/.test(resetEmail)) {
            setResetError("Email format is invalid");
            return;
        }

        setIsResetting(true);
        try {
            const response = await apiClient.post('/api/accounts/password-reset/', {
                email: resetEmail.trim(),
            });
            setResetMessage(
                response.data?.message ||
                "If an account exists with that email, a password reset link has been sent."
            );
        } catch (err) {
            if (err.response?.status === 429) {
                setResetError(
                    err.response?.data?.detail ||
                    "Too many reset requests. Please wait a minute and try again."
                );
            } else {
                setResetError(
                    err.response?.data?.error ||
                    err.response?.data?.detail ||
                    "Failed to send reset link. Please try again."
                );
            }
        } finally {
            setIsResetting(false);
        }
    };

    return (
        <div className="md:min-h-[80vh] flex items-center justify-center py-12 px-8 md:p-12 lg:p-10 xl:p-6">
            <TransitionPopup
                isOpen={popupInfo.isOpen}
                title={translate(popupInfo.title)}
                message={translate(popupInfo.message)}
            />

            <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-10 lg:gap-20 xl:gap-36">
                {/* LEFT SIDE: LOG IN */}
                <div className="flex flex-col">
                    <h1 className="font-inter font-bold text-[#000000] text-[20px] md:text-[32px] xl:text-[48px] leading-[150%] mb-4 md:mb-8">{translate("Log in")}</h1>

                    {isForgotMode ? (
                        <form noValidate onSubmit={handleForgotSubmit} className="space-y-4 md:space-y-6">
                            <div>
                                <label className="block mb-2 font-inter font-normal text-[12px] md:text-[16px] xl:text-[24px] leading-[130%]">
                                    {translate("Email")}
                                </label>
                                <input
                                    type="email"
                                    value={resetEmail}
                                    onChange={(e) => {
                                        setResetEmail(e.target.value);
                                        if (resetError) setResetError("");
                                    }}
                                    placeholder={translate("Enter your account email")}
                                    className={`w-full h-[39px] md:h-[42px] xl:h-[70px] px-4 rounded-[12px] md:rounded-[16px] xl:rounded-[20px] bg-[#D9D9D9] outline-none ${resetError ? 'border border-[#CC0000]' : ''}`}
                                />
                                {resetError && <p className="text-[#CC0000] font-inter text-[10px] md:text-[12px] xl:text-[14px] mt-2">{translate(resetError)}</p>}
                                {resetMessage && <p className="text-green-700 font-inter text-[10px] md:text-[12px] xl:text-[14px] mt-2">{translate(resetMessage)}</p>}
                            </div>

                            <div className="flex items-center gap-4">
                                <button
                                    type="submit"
                                    disabled={isResetting}
                                    className={`bg-[#E6B220] hover:opacity-90 transition text-[#F2EDE0] px-8 py-3 rounded-xl font-inter font-bold text-[10px] md:text-[15px] xl:text-[22px] leading-[150%] ${isResetting ? 'opacity-70 cursor-not-allowed' : ''}`}
                                >
                                    {translate(isResetting ? "Sending..." : "Send reset link")}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setIsForgotMode(false)}
                                    className="font-inter font-normal text-[12px] md:text-[16px] xl:text-[20px] underline hover:opacity-80"
                                >
                                    {translate("Back to Sign in")}
                                </button>
                            </div>
                        </form>
                    ) : (
                    <form noValidate onSubmit={handleSignIn} className="space-y-4 md:space-y-6">
                        <div>
                            <label className="block font-inter font-normal text-[12px] md:text-[16px] xl:text-[24px] leading-[130%] mb-2">{translate("Email")}</label>
                            <input
                                ref={emailRef}
                                type="email"
                                required
                                className={`w-full bg-[#D9D9D9] p-4 rounded-2xl outline-none ${errors.email ? 'border border-[#CC0000]' : ''}`}
                                value={email}
                                onChange={(e) => {
                                    setEmail(e.target.value);
                                    if (errors.email) setErrors({ ...errors, email: '' });
                                }}
                            />
                            {errors.email && <p className="text-[#CC0000] font-inter text-[10px] md:text-[12px] xl:text-[14px] mt-2">{translate(errors.email)}</p>}
                        </div>

                        <div>
                            <label className="block font-inter font-normal text-[12px] md:text-[16px] xl:text-[24px] leading-[130%] mb-2">{translate("Password")}</label>
                            <div className="relative">
                                <input
                                    ref={passwordRef}
                                    type={showPassword ? "text" : "password"}
                                    required
                                    className={`w-full bg-[#D9D9D9] p-4 rounded-2xl outline-none pr-12 ${errors.password ? 'border border-[#CC0000]' : ''}`}
                                    value={password}
                                    onChange={(e) => {
                                        setPassword(e.target.value);
                                        if (errors.password) setErrors({ ...errors, password: '' });
                                    }}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600"
                                >
                                    {showPassword ? <PiEyeLight size={24} /> : <PiEyeSlash size={24} />}
                                </button>
                            </div>
                            {errors.password && <p className="text-[#CC0000] font-inter text-[10px] md:text-[12px] xl:text-[14px] mt-2">{translate(errors.password)}</p>}
                        </div>

                        <button
                            type="button"
                            onClick={() => {
                                setIsForgotMode(true);
                                setResetEmail(email);
                                setResetMessage("");
                                setResetError("");
                            }}
                            className="block min-h-[44px] inline-flex items-center font-inter font-normal text-[12px] md:text-[16px] xl:text-[24px] leading-[130%] text-[#2563EB] underline hover:opacity-80 text-left"
                        >
                            {translate("Forgot your password?")}
                        </button>

                        {errors.submit && <p className="text-[#CC0000] font-inter text-[12px] md:text-[14px] xl:text-[18px] mt-2">{translate(errors.submit)}</p>}

                        <button
                            type="submit"
                            disabled={isLoading}
                            className={`bg-[#E6B220] hover:opacity-90 transition text-[#F2EDE0] px-10 py-3 rounded-xl font-inter font-bold text-[10px] md:text-[15px] xl:text-[22px] leading-[150%] ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
                        >
                            {translate(isLoading ? "Signing in..." : "Sign in")}
                        </button>
                    </form>
                    )}
                </div>

                {/* RIGHT SIDE: NEW CUSTOMER */}
                <div className="flex flex-col">
                    <h2 className="font-inter font-bold text-[#000000] text-[20px] md:text-[32px] xl:text-[48px] leading-[150%] mb-4 md:mb-8">{translate("New Customer?")}</h2>

                    <div className="space-y-1 md:space-y-6">
                        <div>
                            <p className="font-inter font-normal text-[12px] md:text-[16px] xl:text-[24px] leading-[130%] mb-2 md:mb-4">{translate("Register here")}</p>
                            <button
                                onClick={handleRegisterClick}
                                className="bg-[#E6B220] hover:opacity-90 transition text-[#F2EDE0] px-10 py-3 rounded-xl font-inter font-bold text-[10px] md:text-[15px] xl:text-[22px] leading-[150%]"
                            >
                                {translate("Register")}
                            </button>
                        </div>

                        <div className="pt-4">
                            <p className="font-inter font-normal text-[12px] md:text-[16px] xl:text-[24px] leading-[130%] mb-2 md:mb-4">{translate("Or")}</p>
                            <button
                                onClick={handleGuestClick}
                                className="min-h-[44px] inline-flex items-center font-inter font-medium text-[12px] md:text-[16px] xl:text-[24px] text-[#0C8CE9] leading-[130%]"
                            >
                                {translate("continue as guest")}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginForm;