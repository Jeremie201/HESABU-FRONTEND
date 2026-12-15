import { useRef, useState } from "react";
import { LuGift, LuMenu, LuX } from "react-icons/lu";
import { Link, NavLink, useLocation } from "react-router-dom";

import BrandLogo from "./BrandLogo";
import {
  christmasOfferLastDay,
  christmasQuoteUrl,
  isChristmasOfferActive,
} from "../data/christmasOffer";

const navigation = [
  { to: "/", label: "Accueil" },
  { to: "/services", label: "Services" },
  { to: "/solutions", label: "Solutions" },
  { to: "/ressources", label: "Ressources" },
  { to: "/about", label: "À propos" },
  { to: "/contact", label: "Contact" },
];

const clientLinkClass =
  "responsive-action min-h-11 items-center justify-center rounded-lg bg-hesabu px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-gray-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hesabu";

function navigationLinkClass({ isActive }) {
  return [
    "flex min-h-11 items-center rounded-lg px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hesabu",
    isActive ? "bg-gray-50 text-hesabu" : "text-gray-700 hover:bg-gray-100 hover:text-hesabu",
  ].join(" ");
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);
  const { pathname } = useLocation();
  const christmasActive = isChristmasOfferActive();
  const closeMenu = () => setMenuOpen(false);

  const handleEscape = (event) => {
    if (event.key === "Escape" && menuOpen) {
      closeMenu();
      menuButton.current?.focus();
    }
  };

  return (
    <nav
      className="sticky top-0 z-50 border-b border-gray-200 bg-white"
      aria-label="Navigation principale"
      onKeyDown={handleEscape}
    >
      {christmasActive && pathname !== "/devis" && (
        <Link
          to={christmasQuoteUrl}
          onClick={closeMenu}
          className="flex min-h-9 items-center justify-center gap-2 bg-hesabu-gradient px-3 py-2 text-center text-sm/5 text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-white"
        >
          <LuGift aria-hidden="true" className="size-4 shrink-0" />
          <span>
            <strong>Noël chez HESABU</strong>
            <span aria-hidden="true"> · </span>
            Jusqu’au {christmasOfferLastDay}
          </span>
        </Link>
      )}

      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:min-h-18 sm:px-6 md:px-8">
        <BrandLogo festive={christmasActive} onClick={closeMenu} />

        <div className="hidden items-center gap-1 lg:flex xl:gap-2">
          {navigation.map(({ to, label }) => (
            <NavLink key={to} to={to} className={navigationLinkClass}>
              {label}
            </NavLink>
          ))}
        </div>

        <Link to="/client" className={`hidden lg:inline-flex ${clientLinkClass}`}>
          Espace client
        </Link>

        <button
          ref={menuButton}
          type="button"
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label={menuOpen ? "Fermer le menu principal" : "Ouvrir le menu principal"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="grid size-11 place-items-center rounded-lg border border-gray-200 text-hesabu hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hesabu lg:hidden"
        >
          {menuOpen ? (
            <LuX aria-hidden="true" className="size-6" />
          ) : (
            <LuMenu aria-hidden="true" className="size-6" />
          )}
        </button>
      </div>

      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="absolute inset-x-0 top-full grid max-h-[calc(100dvh-7.5rem)] gap-1 overflow-auto border-b border-gray-200 bg-white px-4 py-3 shadow-lg sm:px-6 lg:hidden"
      >
        {navigation.map(({ to, label }) => (
          <NavLink key={to} to={to} onClick={closeMenu} className={navigationLinkClass}>
            {label}
          </NavLink>
        ))}
        <Link to="/client" onClick={closeMenu} className={`mt-1 inline-flex ${clientLinkClass}`}>
          Espace client
        </Link>
      </div>
    </nav>
  );
}
