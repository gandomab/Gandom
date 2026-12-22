
import React from "react";
import { Navigate } from "react-router-dom";
import LoginHeroSection from "../../components/LoginHeroSection/LoginHeroSection";
import LoginForm from "../../components/LoginFormSection/LoginForm";
import { useUser } from "../../contexts/UserContext";

const LoginPage = () => {
    const { user } = useUser();

    // Redirect logged-in users to the Home page
    if (user) {
        return <Navigate to="/" replace />;
    }

    return (
        <div className="w-full">
            {/* Hero section for the login page */}
            <section className="mt-4 mb-4">
                <LoginHeroSection />
            </section>

            <section className="mb-14">
                <LoginForm />
            </section>
        </div>
    );
};

export default LoginPage;
