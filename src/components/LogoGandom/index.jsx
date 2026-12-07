import logo from "../../assets/Logo Gandom/Logo color.webp"
import { Link } from "react-router-dom";

const LogoGandom = () => {
  return (
    <div className="flex items-center">
      <Link to="/">
        <img
          src={logo}
          alt="LogoGandom"
          className="h-[38px] md:h-[48px] lg:h-[58px] xl:h-[68px]  w-auto object-contain"
        />
      </Link>
    </div>
  );
};

export default LogoGandom;
