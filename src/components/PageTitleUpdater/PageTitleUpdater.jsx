import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const PageTitleUpdater = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const titles = {
      "/": "Gandom — Organic Homemade Dishes in Stockholm",
      "/productsPage": "Dishes — Gandom",
      "/about-us": "About Us — Gandom",
      "/gym": "Gym & Fitness Meals — Gandom",
      "/events": "Events & Catering — Gandom",
      "/subscription": "Subscription — Gandom",
      "/pay": "Checkout & Payment — Gandom",
      "/payment-success": "Order Confirmed — Gandom",
      "/your-cart": "Your Cart — Gandom",
      "/login": "Login — Gandom",
      "/register": "Register — Gandom",
      "/address": "Delivery Address — Gandom",
      "/terms": "Terms & Conditions — Gandom",
      "/privacy": "Privacy Policy — Gandom",
      "/cookies": "Cookie Policy — Gandom",
    };

    if (pathname.startsWith("/productdetail/")) {
      const slug = decodeURIComponent(pathname.replace("/productdetail/", ""));
      document.title = `${slug} — Gandom`;
    } else {
      document.title = titles[pathname] || "Page Not Found — Gandom";
    }
  }, [pathname]);

  return null;
};

export default PageTitleUpdater;