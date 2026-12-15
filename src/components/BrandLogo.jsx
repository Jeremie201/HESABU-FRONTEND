import { Link } from "react-router-dom";

import christmasLogo from "../assets/hero.webp";
import logo from "../assets/logo-hesabu.webp";
import { isChristmasOfferActive } from "../data/christmasOffer";

export default function BrandLogo({
  className = "",
  festive = isChristmasOfferActive(),
  onClick,
}) {
  return (
    <Link
      to="/"
      className={`relative inline-block h-12 w-36 shrink-0 rounded-lg align-middle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hesabu sm:h-14 sm:w-42 ${className}`}
      aria-label="HESABU SARLU - Accueil"
      onClick={onClick}
    >
      <img
        src={festive ? christmasLogo : logo}
        alt="HESABU SARLU"
        width={festive ? 1694 : 640}
        height={festive ? 928 : 351}
        className="absolute top-1/2 left-0 h-auto w-full -translate-y-1/2"
      />
    </Link>
  );
}
