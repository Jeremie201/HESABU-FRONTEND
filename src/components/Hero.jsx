import { Link } from "react-router-dom";

import affiche from "../assets/affiche.webp";

export default function Hero({ followsChristmasOffer }) {
  const Heading = followsChristmasOffer ? "h2" : "h1";

  return (
    <section className="bg-white" aria-labelledby="home-hero-title">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 py-14 sm:py-18 md:px-8 lg:grid-cols-2 lg:gap-14">
        <div>
          <p className="mb-3 text-sm font-bold tracking-wider text-red-700 uppercase">
            GPS et télématique en RDC
          </p>
          <Heading
            id="home-hero-title"
            className="max-w-xl text-3xl leading-[1.08] font-extrabold tracking-tight text-gray-950 sm:text-4xl lg:text-5xl"
          >
            Géolocalisez vos véhicules et pilotez votre flotte
          </Heading>
          <p className="mt-4 max-w-xl text-base/7 text-gray-700 sm:text-lg/8">
            Depuis votre téléphone ou votre ordinateur, suivez vos trajets,
            configurez vos alertes et consultez vos données de carburant.
            HESABU accompagne particuliers et entreprises à Kinshasa et en RDC.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to={followsChristmasOffer ? "/solutions" : "/devis"}
              className="inline-flex min-h-12 items-center justify-center rounded-lg bg-red-700 px-5 py-3 font-semibold text-white transition-colors hover:bg-red-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
            >
              {followsChristmasOffer ? "Découvrir nos solutions" : "Demander un devis"}
            </Link>
            <Link
              to="/client"
              className="inline-flex min-h-12 items-center justify-center rounded-lg border border-red-200 px-5 py-3 font-semibold text-red-700 transition-colors hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
            >
              Espace client
            </Link>
          </div>
        </div>

        <img
          src={affiche}
          alt="Aperçu de la plateforme HESABU pour le suivi des véhicules."
          width="1080"
          height="720"
          loading={followsChristmasOffer ? "lazy" : "eager"}
          fetchPriority={followsChristmasOffer ? "auto" : "high"}
          decoding="async"
          className="w-full rounded-2xl border border-red-100"
        />
      </div>
    </section>
  );
}
