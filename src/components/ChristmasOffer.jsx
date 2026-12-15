import { Link } from "react-router-dom";

import christmasPhoto from "../assets/ads/noel-hesabu.webp";
import { christmasQuoteUrl, isChristmasOfferActive } from "../data/christmasOffer";

export default function ChristmasOffer() {
  if (!isChristmasOfferActive()) {
    return null;
  }

  return (
    <section
      aria-labelledby="christmas-offer-title"
      className="overflow-hidden border-b border-[#9d6c43] bg-[#360c18] text-[#fff8ec]"
    >
      <div className="mx-auto grid max-w-7xl items-stretch lg:grid-cols-2">
        <div className="relative z-10 px-6 py-10 sm:px-10 sm:py-14 lg:pl-12 lg:pr-6 xl:py-18">
          <p className="mb-4 flex items-center gap-2 font-semibold text-[#ffdc9f]">
            <span aria-hidden="true">✦</span> Joyeux Noël de la part de HESABU
          </p>
          <h2
            id="christmas-offer-title"
            className="max-w-xl text-3xl leading-tight font-extrabold sm:text-4xl xl:text-5xl"
          >
            Tous nos dispositifs sont en promotion
          </h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-[#f7e5de] sm:text-lg">
            GPS, dispositifs de gestion et de détection du niveau de carburant, relais de
            coupure à distance et caméras embarquées à double objectif.
          </p>
          <Link
            to={christmasQuoteUrl}
            className="mt-7 inline-flex min-h-12 items-center gap-3 rounded-lg bg-[#ffdc9f] px-5 py-3 font-bold text-[#360c18] transition-colors hover:bg-[#ffebc5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffdc9f]"
          >
            Demander un devis de Noël <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="relative min-h-52 sm:min-h-72">
          <img
            src={christmasPhoto}
            alt=""
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-b from-[#360c18] via-transparent to-transparent lg:bg-linear-to-r"
          />
        </div>
      </div>
    </section>
  );
}
