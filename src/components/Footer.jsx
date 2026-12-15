import { Link } from "react-router-dom";
import { LuGlobe, LuMail, LuMapPin, LuPhone } from "react-icons/lu";

import BrandLogo from "./BrandLogo";

function Footer() {
  return (
    <footer className="bg-gray-950 text-white">

      <div className="max-w-7xl mx-auto px-6 md:px-8 py-16">

        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-4
            gap-12
          "
        >

          {/* ENTREPRISE */}

          <div>

            <BrandLogo className="mb-4 bg-white" />

            <p className="text-gray-300 leading-7">
              HESABU SARLU accompagne entreprises, institutions et particuliers
              à Kinshasa et en RDC avec des solutions GPS, IoT et télématiques.
            </p>

          </div>

          {/* LIENS RAPIDES */}

          <nav aria-label="Navigation du pied de page">

            <h3 className="text-xl font-bold mb-5 text-white">
              Navigation
            </h3>

            <ul className="space-y-3 text-gray-300">

              <li>
                <Link
                  to="/"
                  className="
                    hover:text-white
                    transition
                    focus:outline-none
                    focus:ring-2
                    focus:ring-hesabu
                    rounded
                  "
                >
                  Accueil
                </Link>
              </li>

              <li>
                <Link
                  to="/services"
                  className="
                    hover:text-white
                    transition
                    focus:outline-none
                    focus:ring-2
                    focus:ring-hesabu
                    rounded
                  "
                >
                  Services
                </Link>
              </li>

              <li>
                <Link
                  to="/solutions"
                  className="
                    hover:text-white
                    transition
                    focus:outline-none
                    focus:ring-2
                    focus:ring-hesabu
                    rounded
                  "
                >
                  Solutions
                </Link>
              </li>

              <li>
                <Link
                  to="/ressources"
                  className="
                    hover:text-white
                    transition
                    focus:outline-none
                    focus:ring-2
                    focus:ring-hesabu
                    rounded
                  "
                >
                  Ressources
                </Link>
              </li>

              <li>
                <Link
                  to="/about"
                  className="
                    hover:text-white
                    transition
                    focus:outline-none
                    focus:ring-2
                    focus:ring-hesabu
                    rounded
                  "
                >
                  À propos
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  className="
                    hover:text-white
                    transition
                    focus:outline-none
                    focus:ring-2
                    focus:ring-hesabu
                    rounded
                  "
                >
                  Contact
                </Link>
              </li>

              <li>
                <Link
                  to="/devis"
                  className="
                    hover:text-white
                    transition
                    focus:outline-none
                    focus:ring-2
                    focus:ring-hesabu
                    rounded
                  "
                >
                  Demander un devis
                </Link>
              </li>

            </ul>

          </nav>

          {/* SERVICES */}

          <div>

            <h3 className="text-xl font-bold mb-5 text-white">
              Nos services
            </h3>

            <ul className="space-y-3 text-gray-300">

              <li>
                Géolocalisation GPS
              </li>

              <li>
                Gestion de flotte
              </li>

              <li>
                Sécurité antivol
              </li>

              <li>
                Vidéosurveillance embarquée
              </li>

              <li>
                Suivi du carburant
              </li>

              <li>
                Rapports et télématique
              </li>

              <li>
                Maintenance et assistance
              </li>

            </ul>

          </div>

          {/* CONTACT */}

          <div>

            <h3 className="text-xl font-bold mb-5 text-white">
              Contact
            </h3>

            <address className="not-italic space-y-3 text-gray-300">

              <p className="flex items-start gap-2.5">
                <LuMapPin aria-hidden="true" className="mt-1 size-4 shrink-0 text-hesabu" />
                Boulevard du 30 Juin,
                Anciennes Galeries Présidentielles,
                06B1-29, Kinshasa Gombe
              </p>

              <p className="flex items-center gap-2.5">
                <LuPhone aria-hidden="true" className="size-4 shrink-0 text-hesabu" />

                <a
                  href="tel:+243839573532"
                  className="
                    hover:text-white
                    hover:underline
                    focus:outline-none
                    focus:ring-2
                    focus:ring-hesabu
                    rounded
                  "
                >
                  +243 839 573 532
                </a>
              </p>

              <p className="flex items-center gap-2.5">
                <LuMail aria-hidden="true" className="size-4 shrink-0 text-hesabu" />

                <a
                  href="mailto:iot@hesaburdc.com"
                  className="
                    hover:text-white
                    hover:underline
                    focus:outline-none
                    focus:ring-2
                    focus:ring-hesabu
                    rounded
                    break-all
                  "
                >
                  iot@hesaburdc.com
                </a>
              </p>

              <p className="flex items-center gap-2.5">
                <LuGlobe aria-hidden="true" className="size-4 shrink-0 text-hesabu" />

                <a
                  href="https://hesabudrc.com/"
                  className="
                    hover:text-white
                    hover:underline
                    focus:outline-none
                    focus:ring-2
                    focus:ring-hesabu
                    rounded
                  "
                >
                  hesabudrc.com
                </a>
              </p>

            </address>

          </div>

        </div>

        {/* INFOS LEGALES */}

        <div className="border-t border-gray-800 mt-12 pt-8">

          <div
            className="
              grid
              grid-cols-1
              md:grid-cols-3
              gap-6
              text-center
              text-gray-300
            "
          >

            <div>
              <span className="font-semibold text-white">
                RCCM :
              </span>
              <br />
              CD/KNG/RCCM/22-B-01985
            </div>

            <div>
              <span className="font-semibold text-white">
                IDNAT :
              </span>
              <br />
              01-A0101-N17482K
            </div>

            <div>
              <span className="font-semibold text-white">
                NIF :
              </span>
              <br />
              A2300456X
            </div>

          </div>

        </div>

        {/* COPYRIGHT */}

        <div className="border-t border-gray-800 mt-8 pt-6 text-center text-gray-400">

          © {new Date().getFullYear()} HESABU SARLU — Tous droits réservés.

        </div>

      </div>

    </footer>
  );
}

export default Footer;
