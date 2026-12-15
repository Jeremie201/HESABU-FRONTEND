import { Link } from "react-router-dom";
import {
  LuFuel,
  LuGift,
  LuMapPin,
  LuShieldCheck,
  LuVideo,
} from "react-icons/lu";

import christmasPhoto from "../assets/ads/noel-hesabu.webp";
import { christmasQuoteUrl } from "../data/christmasOffer";
import "./ChristmasOffer.css";

const equipment = [
  {
    id: "gps",
    icon: LuMapPin,
    name: "GPS en temps réel",
    description: "Retrouvez vos véhicules sur la carte à tout moment.",
  },
  {
    id: "carburant",
    icon: LuFuel,
    name: "Suivi du carburant",
    description: "Suivez vos niveaux et votre consommation.",
  },
  {
    id: "coupure",
    icon: LuShieldCheck,
    name: "Coupure à distance",
    description: "Ajoutez une protection antivol à vos véhicules.",
  },
  {
    id: "camera",
    icon: LuVideo,
    name: "Caméras embarquées",
    description: "Filmez la route et l’habitacle avec un double objectif.",
  },
];

export default function ChristmasOffer() {
  return (
    <>
      <section className="overflow-hidden bg-hesabu-gradient text-white" aria-labelledby="christmas-offer-title">
        <div className="christmas-hero__inner mx-auto grid max-w-7xl items-center gap-7 px-6 py-9 sm:py-14 md:px-8 lg:gap-10 lg:py-18">
          <div className="relative z-2 min-w-0">
            <p className="section-kicker mb-5 inline-flex items-center gap-2.5 tracking-normal">
              <LuGift aria-hidden="true" className="size-5 shrink-0" />
              Offres de Noël sur tous nos équipements
            </p>

            <h1 id="christmas-offer-title" className="christmas-hero__title">
              Roulez l’esprit <em>tranquille.</em>
            </h1>

            <p className="section-description mt-5 max-w-[49ch] text-white">
              Suivez vos véhicules en temps réel et recevez des alertes où que vous soyez.
              Profitez des offres de Noël pour équiper votre voiture ou votre flotte.
            </p>

            <div className="mt-7 flex flex-wrap gap-3 sm:mt-8">
              <Link
                to={christmasQuoteUrl}
                aria-label="Demander mon devis de Noël"
                className="responsive-action inline-flex min-h-12 items-center justify-center rounded-lg bg-white px-4 py-3 text-sm font-bold text-hesabu transition-colors hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:px-6 sm:text-base"
              >
                <span className="sm:hidden">Devis de Noël</span>
                <span className="hidden sm:inline">Demander mon devis de Noël</span>
              </Link>
              <a
                href="#equipements-noel"
                className="responsive-action inline-flex min-h-12 items-center justify-center rounded-lg border border-white px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-hesabu focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:px-6 sm:text-base"
              >
                Voir les équipements
              </a>
            </div>
          </div>

          <div className="media-frame aspect-[3/2] w-full min-w-0 max-w-2xl justify-self-center overflow-visible">
            <img
              src={christmasPhoto}
              alt=""
              width="1400"
              height="933"
              fetchPriority="high"
              decoding="async"
              className="christmas-hero__vehicle size-full object-contain"
            />
          </div>
        </div>
      </section>

      <section
        id="equipements-noel"
        aria-labelledby="christmas-equipment-title"
        tabIndex={-1}
        className="scroll-mt-32 border-b border-gray-200 bg-hesabu-map"
      >
        <div className="mx-auto max-w-7xl px-6 py-11 sm:py-14 md:px-8">
          <h2
            id="christmas-equipment-title"
            className="text-2xl font-bold tracking-tight text-gray-950 sm:text-3xl"
          >
            Équipez vos véhicules selon vos besoins
          </h2>
          <p className="section-description mt-2 text-gray-800">
            Sélectionnez un équipement pour préparer votre devis.
          </p>

          <ul className="mt-6 grid grid-cols-1 gap-3 min-[375px]:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {equipment.map(({ id, icon: Icon, name, description }) => (
              <li key={id}>
                <Link
                  to={`${christmasQuoteUrl}&equipement=${id}`}
                  className="responsive-card group block h-full rounded-xl border border-gray-200 bg-white p-4 hover:border-hesabu focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hesabu sm:p-5"
                >
                  <span className="mb-3 inline-flex size-10 items-center justify-center rounded-lg bg-gray-50 text-hesabu transition-colors group-hover:bg-hesabu group-hover:text-white">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <h3 className="text-base/5 font-bold text-gray-950 sm:text-lg/6">{name}</h3>
                  <p className="mt-1.5 text-sm/5 text-gray-700 sm:text-base/6">{description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
