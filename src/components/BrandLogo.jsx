import { Link } from "react-router-dom";

import logo from "../assets/hero.webp";
import christmasHat from "../assets/ads/chapeau-noel.webp";
import { isChristmasOfferActive } from "../data/christmasOffer";

export default function BrandLogo({
  className = "",
  festive = isChristmasOfferActive(),
  onClick,
}) {
  return (
    <Link
      to="/"
      className={`relative inline-block h-12 w-36 shrink-0 rounded-lg align-middle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 sm:h-14 sm:w-42 ${className}`}
      aria-label="HESABU SARLU - Accueil"
      onClick={onClick}
    >
      <img
        src={logo}
        alt="HESABU SARLU"
        width="640"
        height="351"
        className="absolute top-1/2 left-0 h-auto w-full -translate-y-1/2"
      />
      {festive && (
        <img
          src={christmasHat}
          alt=""
          className="pointer-events-none absolute top-1/2 left-0 w-[26%] -translate-y-[115%]"
        />
      )}
    </Link>
  );
}
