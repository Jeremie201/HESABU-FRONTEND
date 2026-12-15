import { Link } from "react-router-dom";

import affiche from "../assets/affiche.webp";

export default function Hero({ followsChristmasOffer }) {
  const Heading = followsChristmasOffer ? "h2" : "h1";

  return (
    <section className="bg-hesabu-gradient text-white" aria-labelledby="home-hero-title">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 py-14 sm:py-18 md:px-8 lg:grid-cols-2 lg:gap-14">
        <div>
          <p className="mb-3 text-sm font-bold tracking-wider uppercase">
            GPS et télématique en RDC
          </p>
          <Heading
            id="home-hero-title"
            className="max-w-xl text-3xl leading-[1.08] font-extrabold tracking-tight sm:text-4xl lg:text-5xl"
          >
            Géolocalisez vos véhicules et pilotez votre flotte
          </Heading>
          <p className="mt-4 max-w-xl text-base/7 sm:text-lg/8">
            Suivez vos trajets, recevez vos alertes et consultez les données de
            carburant ou la vidéo des véhicules équipés depuis votre téléphone
            ou votre ordinateur.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to={followsChristmasOffer ? "/solutions" : "/devis"}
              className="responsive-action inline-flex min-h-12 items-center justify-center rounded-lg bg-white px-5 py-3 font-semibold text-hesabu transition-colors hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              {followsChristmasOffer ? "Découvrir nos solutions" : "Demander un devis"}
            </Link>
            <Link
              to="/client"
              className="responsive-action inline-flex min-h-12 items-center justify-center rounded-lg border border-white px-5 py-3 font-semibold transition-colors hover:bg-white hover:text-hesabu focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Espace client
            </Link>
          </div>
        </div>

        <div className="media-frame min-w-0 rounded-2xl border border-white/30">
          <img
            src={affiche}
            alt="Aperçu de la plateforme HESABU pour le suivi des véhicules."
            width="1080"
            height="720"
            loading={followsChristmasOffer ? "lazy" : "eager"}
            fetchPriority={followsChristmasOffer ? "auto" : "high"}
            decoding="async"
            className="h-auto w-full"
          />
        </div>
      </div>
    </section>
  );
}
