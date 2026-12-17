import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import apiClient from '../../services/api';
import { useLanguage } from '../../contexts/LanguageContext';

const ResetPasswordPage = () => {
    const { translate } = useLanguage();
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const uid = searchParams.get('uid') || '';
    const token = searchParams.get('token') || '';

    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setMessage('');

        if (!uid || !token) {
            setError('Invalid or missing reset link.');
            return;
        }
        if (!newPassword || newPassword.length < 8) {
            setError('Password must be at least 8 characters.');
            return;
        }
        if (newPassword !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }

        setIsSubmitting(true);
        try {
            const response = await apiClient.post('/api/accounts/password-reset/confirm/', {
                uid,
                token,
                new_password: newPassword,
                confirm_password: confirmPassword,
            });
            setMessage(response.data?.message || 'Password has been reset successfully.');
            setTimeout(() => navigate('/login'), 1800);
        } catch (err) {
            const data = err.response?.data;
            setError(
                data?.error ||
                data?.non_field_errors?.[0] ||
                data?.confirm_password?.[0] ||
                data?.new_password?.[0] ||
                'Invalid or expired reset link.'
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-[70vh] flex items-center justify-center py-12 px-6">
            <div className="max-w-md w-full">
                <h1 className="font-inter font-bold text-[#000000] text-[24px] md:text-[32px] mb-6">
                    {translate('Reset Password')}
                </h1>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block mb-2 font-inter text-[14px] md:text-[16px]">
                            {translate('New Password')}
                        </label>
                        <input
                            type="password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            className="w-full h-[46px] px-4 rounded-[12px] bg-[#D9D9D9] outline-none"
                        />
                    </div>

                    <div>
                        <label className="block mb-2 font-inter text-[14px] md:text-[16px]">
                            {translate('Confirm New Password')}
                        </label>
                        <input
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="w-full h-[46px] px-4 rounded-[12px] bg-[#D9D9D9] outline-none"
                        />
                    </div>

                    {error && <p className="text-[#CC0000] font-inter text-[14px]">{translate(error)}</p>}
                    {message && <p className="text-green-700 font-inter text-[14px]">{translate(message)}</p>}

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className={`bg-[#E6B220] hover:opacity-90 transition text-[#F2EDE0] px-8 py-3 rounded-xl font-inter font-bold text-[15px] ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                    >
                        {translate(isSubmitting ? 'Resetting...' : 'Reset Password')}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ResetPasswordPage;
