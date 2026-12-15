import { useState } from "react";
import { Link } from "react-router-dom";
import {
  LuFuel,
  LuGift,
  LuMapPin,
  LuPause,
  LuPlay,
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
  const [snowPaused, setSnowPaused] = useState(false);
  const snowAction = snowPaused
    ? "Relancer la chute des flocons"
    : "Mettre les flocons en pause";

  return (
    <>
      <section className="christmas-hero" aria-labelledby="christmas-offer-title">
        <div className="christmas-hero__photo">
          <img
            src={christmasPhoto}
            alt=""
            width="1280"
            height="853"
            fetchPriority="high"
            decoding="async"
          />
        </div>

        <div className="christmas-snow" data-paused={snowPaused} aria-hidden="true">
          {snowflakes.map((style) => (
            <span className="christmas-snow__track" key={style.left} style={style}>
              <LuSnowflake className="christmas-snow__flake" strokeWidth={1.5} />
            </span>
          ))}
        </div>

        <div className="christmas-hero__inner mx-auto max-w-7xl px-6 md:px-8">
          <div className="max-w-[34rem]">
            <p className="mb-5 inline-flex items-center gap-2.5 text-sm font-semibold tracking-wide text-champagne">
              <LuGift aria-hidden="true" className="size-5" />
              Tous nos dispositifs en promotion
            </p>

            <h1 id="christmas-offer-title" className="christmas-hero__title">
              Roulez l’esprit <em>tranquille.</em>
            </h1>

            <p className="mt-5 max-w-[28rem] text-base/7 text-red-100 sm:text-lg/8">
              Suivez vos véhicules en temps réel et renforcez leur sécurité.
              Équipez votre voiture ou votre flotte aux tarifs de Noël.
            </p>

            <div className="mt-7 flex flex-wrap gap-3 sm:mt-8">
              <Link
                to={christmasQuoteUrl}
                aria-label="Demander mon devis de Noël"
                className="inline-flex min-h-12 items-center justify-center rounded-lg bg-champagne px-4 py-3 text-sm font-bold text-red-950 transition-colors hover:bg-champagne-light focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne sm:px-6 sm:text-base"
              >
                <span className="sm:hidden">Devis de Noël</span>
                <span className="hidden sm:inline">Demander mon devis de Noël</span>
              </Link>
              <a
                href="#equipements-noel"
                className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/45 bg-red-950/25 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/12 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:px-6 sm:text-base"
              >
                Voir les équipements
              </a>
            </div>
          </div>
        </div>

        <button
          type="button"
          className="christmas-snow__control"
          onClick={() => setSnowPaused((previous) => !previous)}
          title={snowAction}
          aria-label={snowAction}
        >
          {snowPaused ? <LuPlay aria-hidden="true" /> : <LuPause aria-hidden="true" />}
        </button>
      </section>

      <section
        id="equipements-noel"
        aria-labelledby="christmas-equipment-title"
        tabIndex={-1}
        className="scroll-mt-32 border-b border-red-100 bg-red-50/55"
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
                  className="group block h-full rounded-xl border border-red-100 bg-white p-4 transition-colors hover:border-red-400 hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 sm:p-5"
                >
                  <span className="mb-3 inline-flex size-10 items-center justify-center rounded-lg bg-red-50 text-red-700 transition-colors group-hover:bg-red-700 group-hover:text-white">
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
