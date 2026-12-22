import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

const PageTitleUpdater = () => {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    const titles = {
      "/": "Gandom — Organic Homemade Dishes in Stockholm",
      "/productsPage": "Dishes — Gandom",
      "/about-us": "About Us — Gandom",
      "/gym": "Gym & Fitness Meals — Gandom",
      "/events": "Events & Catering — Gandom",
      "/subscription": "Subscription — Gandom",
      "/pay": "Checkout & Payment — Gandom",
      "/payment-success": "Payment Status — Gandom",
      "/your-cart": "Your Cart — Gandom",
      "/login": "Login — Gandom",
      "/reset-password": "Reset Password — Gandom",
      "/register": "Register — Gandom",
      "/address": "Delivery Address — Gandom",
      "/terms": "Terms & Conditions — Gandom",
      "/privacy": "Privacy Policy — Gandom",
      "/cookies": "Cookie Policy — Gandom",
    };

    if (pathname.startsWith("/productdetail/")) {
      const slug = decodeURIComponent(pathname.replace("/productdetail/", ""));
      const readableName = slug
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
      document.title = `${readableName} — Gandom`;
    } else {
      document.title = titles[pathname] || "Page Not Found — Gandom";
    }
  }, [pathname]);

  return null;
};

export default PageTitleUpdater;