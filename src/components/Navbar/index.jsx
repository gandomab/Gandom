import { useState } from "react";
import { TiShoppingCart } from "react-icons/ti";
import { RxHamburgerMenu, RxCross2 } from "react-icons/rx";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../../contexts/CartContext";
import { useLanguage } from "../../contexts/LanguageContext";
import { IoPerson } from "react-icons/io5";

const Navbar = () => {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { cart } = useCart();
  const { lang, setLang, t } = useLanguage();

  // this is for the total number of items in the cart
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const links = [
    { label: t.home, href: "/" },
    { label: t.dishes, href: "/productsPage" },
    { label: t.aboutUs, href: "/about-us" },
    { label: t.gym, href: "/gym" },
    { label: t.events, href: "/events" },
    { label: t.subscription, href: "/subscription" },
  ];

  const handleGuardedNavigate = (e, targetPath) => {
    if (!targetPath || targetPath === location.pathname) return;

    const event = new CustomEvent("gandom:unsaved-navigate", {
      detail: { to: targetPath },
      cancelable: true,
    });
    const allowed = window.dispatchEvent(event);

    if (!allowed) {
      e?.preventDefault?.();
      e?.stopPropagation?.();
      return;
    }

    if (!e) {
      navigate(targetPath);
    }
  };

  const linkClasses = (href, isActive) => {
    const isCustomActive = href === "/productsPage" && location.pathname.startsWith("/productdetail/");
    const finalIsActive = isActive || isCustomActive;
    return `font-inter text-[16px] ${finalIsActive ? "text-primary font-bold" : "text-black hover:text-black hover:font-bold"}`;
  };

  const mobileLinkClasses = (href, isActive) => {
    const isCustomActive = href === "/productsPage" && location.pathname.startsWith("/productdetail/");
    const finalIsActive = isActive || isCustomActive;
    return `font-inter text-[18px] w-full text-center py-2 rounded ${finalIsActive
      ? "text-primary font-bold underline"
      : "text-black hover:text-primary "
      }`;
  };

  const LanguageSwitch = () => (
    <div
      className="flex items-center gap-1 border border-primary rounded-full px-2 py-0.5 text-[13px] font-inter font-semibold select-none"
      aria-label="Language switch"
    >
      <button
        type="button"
        onClick={() => setLang("SV")}
        className={`px-2 py-0.5 rounded-full transition cursor-pointer ${
          lang === "SV" ? "bg-primary text-white" : "text-black hover:text-primary"
        }`}
      >
        SV
      </button>
      <span className="text-gray-400">/</span>
      <button
        type="button"
        onClick={() => setLang("EN")}
        className={`px-2 py-0.5 rounded-full transition cursor-pointer ${
          lang === "EN" ? "bg-primary text-white" : "text-black hover:text-primary"
        }`}
      >
        EN
      </button>
    </div>
  );

  return (
    <div className="flex items-center justify-end gap-6 relative xl:translate-y-[9px]">
      {/* Desktop Navbar */}
      <div className="hidden lg:flex items-center gap-6">
        {links.map((link) => (
          <NavLink
            key={link.href}
            to={link.href}
            onClick={(e) => handleGuardedNavigate(e, link.href)}
            className={({ isActive }) => linkClasses(link.href, isActive)}
          >
            {link.label}
          </NavLink>
        ))}

        <LanguageSwitch />

        <button
          type="button"
          onClick={() => {
            const event = new CustomEvent("gandom:unsaved-navigate", {
              detail: { to: "/your-cart" },
              cancelable: true,
            });
            if (window.dispatchEvent(event)) {
              navigate("/your-cart");
            }
          }}
          className={`relative p-2 rounded hover:text-primary ${location.pathname === '/your-cart' || location.pathname === '/pay' ? 'text-[#E6B220]' : 'text-black'}`}
        >
          <TiShoppingCart className="w-[27px] h-[24px]" />
          {totalItems > 0 && (
            <span className="absolute top-1 right-1 inline-flex items-center justify-center px-1.5 py-0.5 text-[10px] font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-[#E6B220] rounded-full">
              {totalItems}
            </span>
          )}
        </button>
        <button
          type="button"
          onClick={() => {
            const event = new CustomEvent("gandom:unsaved-navigate", {
              detail: { to: "/login" },
              cancelable: true,
            });
            if (window.dispatchEvent(event)) {
              navigate("/login");
            }
          }}
          className={`relative p-2 rounded hover:text-primary ${location.pathname === '/login' || location.pathname === '/register' ? 'text-[#E6B220]' : 'text-black'}`}
        >
          <IoPerson className="w-[19px] h-[24px]" />
        </button>
      </div>

      {/* Tablet & Mobile Hamburger + Cart */}
      <div className="flex lg:hidden items-center gap-2 translate-y-[6px] md:translate-y-[7px] lg:translate-y-[8px]">
        <button
          type="button"
          onClick={() => {
            const event = new CustomEvent("gandom:unsaved-navigate", {
              detail: { to: "/your-cart" },
              cancelable: true,
            });
            if (window.dispatchEvent(event)) {
              navigate("/your-cart");
              setMobileMenuOpen(false);
            }
          }}
          className={`relative p-2 rounded hover:text-primary ${location.pathname === '/your-cart' || location.pathname === '/pay' ? 'text-[#E6B220]' : 'text-black'}`}
        >
          <TiShoppingCart className="w-[24px] h-[21px] md:w-[32px] md:h-[29px] lg:w-[27px] lg:h-[24px]" />
          {totalItems > 0 && (
            <span className="absolute top-1 right-1 inline-flex items-center justify-center px-1.5 py-0.5 text-[10px] font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-[#E6B220] rounded-full">
              {totalItems}
            </span>
          )}
        </button>
        <button
          type="button"
          onClick={() => {
            const event = new CustomEvent("gandom:unsaved-navigate", {
              detail: { to: "/login" },
              cancelable: true,
            });
            if (window.dispatchEvent(event)) {
              navigate("/login");
              setMobileMenuOpen(false);
            }
          }}
          className={`relative p-2 rounded hover:text-primary ${location.pathname === '/login' || location.pathname === '/register' ? 'text-[#E6B220]' : 'text-black'}`}
        >
          <IoPerson className="w-[18px] h-[16px] md:w-[28px] md:h-[24px] lg:w-[24px] lg:h-[20px]" />
        </button>
        <button
          type="button"
          className={`p-2 rounded hover:text-primary ${isMobileMenuOpen ? 'text-primary' : 'text-black'}`}
          onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <RxCross2 className="w-[22px] h-[22px] md:w-[27px] md:h-[27px]" />
          ) : (
            <RxHamburgerMenu className="w-[22px] h-[22px] md:w-[27px] md:h-[27px]" />
          )}
        </button>
      </div>

      {/* Mobile & Tablet Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full right-0 w-56 bg-grayLight shadow-md flex flex-col items-center py-4 gap-4 lg:hidden z-50">
          {links.map((link) => (
            <NavLink
              key={link.href}
              to={link.href}
              onClick={(e) => {
                const event = new CustomEvent("gandom:unsaved-navigate", {
                  detail: { to: link.href },
                  cancelable: true,
                });
                if (!window.dispatchEvent(event)) {
                  e.preventDefault();
                  e.stopPropagation();
                  return;
                }
                setMobileMenuOpen(false);
              }}
              className={({ isActive }) => mobileLinkClasses(link.href, isActive)}
            >
              {link.label}
            </NavLink>
          ))}
          <LanguageSwitch />
        </div>
      )}
    </div>
  );
};

export default Navbar;