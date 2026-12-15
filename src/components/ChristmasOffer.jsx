import { Link } from "react-router-dom";
import {
  LuFuel,
  LuGift,
  LuMapPin,
  LuShieldCheck,
  LuSnowflake,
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

const snowflakes = Array.from({ length: 36 }, (_, index) => ({
  left: `${(index * 37 + 5) % 99}%`,
  "--flake-size": `${6 + ((index * 7) % 15)}px`,
  "--flake-duration": `${9 + ((index * 3) % 12)}s`,
  "--flake-delay": `-${(index * 3.7) % 17}s`,
  "--flake-drift": `${(index % 2 === 0 ? 1 : -1) * (23 + ((index * 13) % 46))}px`,
  "--flake-opacity": 0.32 + (index % 5) * 0.12,
  "--flake-rotation": `${(index * 17) % 60}deg`,
}));

export default function ChristmasOffer() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-hesabu text-white" aria-labelledby="christmas-offer-title">
        <div className="christmas-snow" aria-hidden="true">
          {snowflakes.map((style) => (
            <span className="christmas-snow__track" key={style.left} style={style}>
              <LuSnowflake className="christmas-snow__flake" strokeWidth={1.5} />
            </span>
          ))}
        </div>

        <div className="christmas-hero__inner mx-auto grid max-w-7xl items-center gap-7 px-6 py-9 sm:py-14 md:px-8 lg:gap-10 lg:py-18">
          <div className="relative z-2 min-w-0">
            <p className="mb-5 inline-flex items-center gap-2.5 text-sm font-semibold tracking-wide">
              <LuGift aria-hidden="true" className="size-5 shrink-0" />
              Tous nos dispositifs en promotion
            </p>

            <h1 id="christmas-offer-title" className="christmas-hero__title">
              Roulez l’esprit <em>tranquille.</em>
            </h1>

            <p className="mt-5 max-w-[28rem] text-base/7 text-white sm:text-lg/8">
              Suivez vos véhicules en temps réel et renforcez leur sécurité.
              Équipez votre voiture ou votre flotte aux tarifs de Noël.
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

          <div className="media-frame aspect-[3/2] min-w-0 rounded-2xl border border-white/65">
            <img
              src={christmasPhoto}
              alt=""
              width="1280"
              height="853"
              fetchPriority="high"
              decoding="async"
              className="size-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      <section
        id="equipements-noel"
        aria-labelledby="christmas-equipment-title"
        tabIndex={-1}
        className="scroll-mt-32 border-b border-gray-200 bg-gray-50"
      >
        <div className="mx-auto max-w-7xl px-6 py-11 sm:py-14 md:px-8">
          <h2
            id="christmas-equipment-title"
            className="text-2xl font-bold tracking-tight text-gray-950 sm:text-3xl"
          >
            Équipez vos véhicules selon vos besoins
          </h2>
          <p className="mt-2 text-base text-gray-700">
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
