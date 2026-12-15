import { Link } from "react-router-dom";
import { LuGlobe, LuMail, LuMapPin, LuPhone } from "react-icons/lu";

import BrandLogo from "./BrandLogo";

const navigation = [
  { to: "/", label: "Accueil" },
  { to: "/services", label: "Services" },
  { to: "/solutions", label: "Solutions" },
  { to: "/ressources", label: "Ressources" },
  { to: "/about", label: "À propos" },
  { to: "/contact", label: "Contact" },
  { to: "/devis", label: "Demander un devis" },
];

const linkClass =
  "inline-flex min-h-11 max-w-full items-center gap-2.5 rounded-sm py-2 text-white/90 underline-offset-4 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:min-h-9 pointer-coarse:min-h-11";

function Footer() {
  return (
    <footer className="bg-hesabu-footer text-white">
      <div className="relative z-40 mx-auto max-w-7xl px-6 py-12 sm:py-16 md:px-8">
        <div className="grid gap-x-6 gap-y-9 min-[375px]:grid-cols-2 md:gap-x-8 lg:grid-cols-4">
          <div className="min-w-0 min-[375px]:col-span-2 md:col-span-1">
            <BrandLogo className="mb-4 bg-white focus-visible:outline-white" />
            <p className="max-w-sm leading-7 text-white/90">
              HESABU SARLU accompagne entreprises, institutions et particuliers
              à Kinshasa et en RDC avec des solutions GPS, IoT et télématiques.
            </p>
          </div>

          <nav aria-label="Navigation du pied de page" className="min-w-0">
            <h3 className="mb-2 text-lg font-bold sm:text-xl">Navigation</h3>
            <ul>
              {navigation.map(({ to, label }) => (
                <li key={to}>
                  <Link className={linkClass} to={to}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="min-w-0">
            <h3 className="mb-3 text-lg font-bold sm:text-xl">Nos services</h3>
            <ul className="space-y-2.5 leading-6 text-white/90">
              <li>Géolocalisation GPS</li>
              <li>Gestion de flotte</li>
              <li>Sécurité antivol</li>
              <li>Vidéosurveillance embarquée</li>
              <li>
                <Link
                  className={`${linkClass} underline`}
                  to="/services#suivi-carburant"
                >
                  Suivi du carburant
                </Link>
              </li>
              <li>Rapports et télématique</li>
              <li>Maintenance et assistance</li>
            </ul>
          </div>

          <div className="min-w-0 min-[375px]:col-span-2 md:col-span-1">
            <h3 className="mb-3 text-lg font-bold sm:text-xl">Contact</h3>
            <address className="not-italic">
              <p className="mb-1 flex items-start gap-2.5 leading-6 text-white/90">
                <LuMapPin aria-hidden="true" className="mt-1 size-4 shrink-0" />
                Boulevard du 30 Juin, Anciennes Galeries Présidentielles,
                06B1-29, Kinshasa Gombe
              </p>
              <ul>
                <li>
                  <a href="tel:+243839573532" className={linkClass}>
                    <LuPhone aria-hidden="true" className="size-4 shrink-0" />
                    <span>+243 839 573 532</span>
                  </a>
                </li>
                <li>
                  <a href="mailto:iot@hesaburdc.com" className={linkClass}>
                    <LuMail aria-hidden="true" className="size-4 shrink-0" />
                    <span className="break-all">iot@hesaburdc.com</span>
                  </a>
                </li>
                <li>
                  <a href="https://hesabudrc.com/" className={linkClass}>
                    <LuGlobe aria-hidden="true" className="size-4 shrink-0" />
                    <span>hesabudrc.com</span>
                  </a>
                </li>
              </ul>
            </address>
          </div>
        </div>

        <dl className="mt-10 grid gap-5 border-t border-white/25 pt-7 text-center sm:grid-cols-3">
          <div>
            <dt className="font-semibold">RCCM :</dt>
            <dd className="mt-1 break-words text-white/90">CD/KNG/RCCM/22-B-01985</dd>
          </div>
          <div>
            <dt className="font-semibold">IDNAT :</dt>
            <dd className="mt-1 break-words text-white/90">01-A0101-N17482K</dd>
          </div>
          <div>
            <dt className="font-semibold">NIF :</dt>
            <dd className="mt-1 break-words text-white/90">A2300456X</dd>
          </div>
        </dl>

        <p className="mt-7 border-t border-white/25 pt-6 text-center text-white/90">
          © {new Date().getFullYear()} HESABU SARLU — Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
