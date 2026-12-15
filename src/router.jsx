import { createBrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import HealthySection from "./components/HealthyDishes";
import AboutUsSection from "./components/AboutUs/AboutUs";
import GymPage from "./pages/GymPage/page.jsx";
import GymHealthy from "./components/Gym/GymHealthy.jsx";
import Hero from "./components/Hero/Hero";
import Delivery from "./components/Delivery";
import AboutUsPage from "./pages/AboutUs/about-us.jsx";
import PayPage from "./pages/Pay/PayPage";
import PaymentSuccessPage from "./pages/PaymentSuccess/PaymentSuccessPage.jsx";
import YourCart from "./pages/YourCart/YourCart";
import HomeEvents from "./components/HomeEvents";
import EventsPage from "./pages/EventsPage/page.jsx";
import HomeCard from "./components/HomeCard/Card.jsx";
import ProductsPage from "./pages/ProductsPage/ProductsPage.jsx";
import ProductDetailPage from "./pages/ProductDetailPage/page.jsx";
import SubscribeSection from "./components/SubscribeSection/SubscribeSection.jsx";
import HomeIconSection from "./components/HomeIconSection/HomeIconSection.jsx";
import LoginPage from "./pages/LoginPage/LoginPage.jsx";
import ResetPasswordPage from "./pages/ResetPasswordPage/ResetPasswordPage.jsx";
import RegisterPage from "./pages/RegisterPage/RegisterPage.jsx";
import AddressPage from "./pages/AddressPage/AddressPage.jsx";
import SubscriptionPage from "./pages/SubscriptionPage/SubscriptionPage.jsx";
import TermsPage from "./pages/LegalPages/TermsPage.jsx";
import PrivacyPage from "./pages/LegalPages/PrivacyPage.jsx";
import CookiesPage from "./pages/LegalPages/CookiesPage.jsx";
import NotFoundPage from "./pages/NotFoundPage/NotFoundPage.jsx";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: (
          <>
            <Hero />
            <HomeIconSection />
            <Delivery />
            <HealthySection />
            <HomeEvents />
            <GymHealthy />
            <SubscribeSection />
            <AboutUsSection />
            <HomeCard />
          </>
        ),
      },
      { path: "terms", element: <TermsPage /> },
      { path: "privacy", element: <PrivacyPage /> },
      { path: "cookies", element: <CookiesPage /> },
      { path: "productsPage", element: <ProductsPage /> },
      { path: "productdetail/:productTitle", element: <ProductDetailPage /> },
      { path: "about-us", element: <AboutUsPage /> },
      { path: "pay", element: <PayPage /> },
      { path: "payment-success", element: <PaymentSuccessPage /> },
      { path: "your-cart", element: <YourCart /> },
      { path: "events", element: <EventsPage /> },
      { path: "gym", element: <GymPage /> },
      { path: "subscription", element: <SubscriptionPage /> },
      { path: "login", element: <LoginPage /> },
      { path: "reset-password", element: <ResetPasswordPage /> },
      { path: "register", element: <RegisterPage /> },
      { path: "address", element: <AddressPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
