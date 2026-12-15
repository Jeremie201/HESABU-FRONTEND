import mapBg from "../assets/map-bg.webp";
import ServiceFeatureCard from "./ServiceFeatureCard";

function SolutionsSection() {
  return (
    <section
      className="relative py-24 overflow-hidden"
      style={{
        backgroundImage: `url(${mapBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
      aria-labelledby="solutions-section-title"
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-white/70 backdrop-blur-[1px]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8">

        {/* ================================= */}
        {/* TITRE */}
        {/* ================================= */}

        <div className="text-center mb-20">

          <span className="text-hesabu uppercase tracking-[4px] font-bold">
            Nos Solutions
          </span>

          <h2
            id="solutions-section-title"
            className="
              text-3xl
              sm:text-4xl
              lg:text-5xl
              font-bold
              text-gray-900
              mt-3
              mb-5
            "
          >
            Des solutions GPS et de gestion de flotte
            adaptées à chaque activité
          </h2>

          <p className="section-description mx-auto max-w-[64ch] text-gray-800">
            Protégez votre voiture, suivez vos livraisons ou pilotez toute votre flotte
            avec les fonctions dont vous avez besoin.
          </p>

        </div>

        {/* ================================= */}
        {/* SOLUTIONS PAR ACTIVITÉ */}
        {/* ================================= */}

        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-4
            gap-8
          "
        >

          {/* PARTICULIERS */}

          <article
            className="
              bg-white/90
              backdrop-blur-md
              p-8
              rounded-3xl
              shadow-lg
              border
              border-gray-100
              responsive-card
            "
          >
            <div
              className="text-6xl mb-5 text-center"
              aria-hidden="true"
            >
              🚗
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
              GPS pour particuliers
            </h3>

            <p className="text-gray-700 mb-5 leading-7">
              Gardez votre véhicule sous surveillance grâce à une solution
              GPS permettant de suivre sa position et ses déplacements
              à Kinshasa et en RDC.
            </p>

            <ul className="space-y-2 text-gray-700">
              <li>✓ Géolocalisation en temps réel</li>
              <li>✓ Protection anti-vol</li>
              <li>✓ Historique des trajets</li>
              <li>✓ Alertes de mouvement</li>
            </ul>
          </article>

          {/* ENTREPRISES */}

          <article
            className="
              bg-white/90
              backdrop-blur-md
              p-8
              rounded-3xl
              shadow-lg
              border
              border-gray-100
              responsive-card
            "
          >
            <div
              className="text-6xl mb-5 text-center"
              aria-hidden="true"
            >
              🏢
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
              Gestion de flotte pour entreprises
            </h3>

            <p className="text-gray-700 mb-5 leading-7">
              Centralisez le suivi de vos véhicules et de vos opérations
              avec une plateforme de gestion de flotte conçue pour améliorer
              le contrôle, la visibilité et les performances.
            </p>

            <ul className="space-y-2 text-gray-700">
              <li>✓ Gestion centralisée de flotte</li>
              <li>✓ Suivi des véhicules et actifs</li>
              <li>✓ Rapports automatisés</li>
              <li>✓ Réduction des coûts d’exploitation</li>
            </ul>
          </article>

          {/* TRANSPORT */}

          <article
            className="
              bg-white/90
              backdrop-blur-md
              p-8
              rounded-3xl
              shadow-lg
              border
              border-gray-100
              responsive-card
            "
          >
            <div
              className="text-6xl mb-5 text-center"
              aria-hidden="true"
            >
              🚚
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
              Transport et logistique
            </h3>

            <p className="text-gray-700 mb-5 leading-7">
              Suivez vos véhicules de transport, améliorez les itinéraires
              et utilisez les données GPS pour optimiser vos opérations
              logistiques à Kinshasa et à travers la RDC.
            </p>

            <ul className="space-y-2 text-gray-700">
              <li>✓ Suivi des livraisons</li>
              <li>✓ Optimisation des itinéraires</li>
              <li>✓ Contrôle du carburant</li>
              <li>✓ Réduction des temps d’arrêt</li>
            </ul>
          </article>

          {/* GESTIONNAIRES */}

          <article
            className="
              bg-white/90
              backdrop-blur-md
              p-8
              rounded-3xl
              shadow-lg
              border
              border-gray-100
              responsive-card
            "
          >
            <div
              className="text-6xl mb-5 text-center"
              aria-hidden="true"
            >
              📊
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
              Pilotage et analyse de flotte
            </h3>

            <p className="text-gray-700 mb-5 leading-7">
              Exploitez les données télématiques de votre flotte grâce à
              des tableaux de bord, rapports et indicateurs permettant
              de suivre les performances de vos opérations.
            </p>

            <ul className="space-y-2 text-gray-700">
              <li>✓ Tableaux de bord en temps réel</li>
              <li>✓ Analyse des performances</li>
              <li>✓ Rapports détaillés</li>
              <li>✓ Indicateurs opérationnels</li>
            </ul>
          </article>

        </div>

        {/* ================================= */}
        {/* FONCTIONNALITÉS PRINCIPALES */}
        {/* ================================= */}

        <div
          className="mt-24"
          aria-labelledby="solutions-features-title"
        >

          <div className="text-center mb-16">

            <span className="text-hesabu uppercase tracking-[4px] font-bold">
              Technologie HESABU
            </span>

            <h2
              id="solutions-features-title"
              className="
                text-3xl
                sm:text-4xl
                lg:text-5xl
                font-bold
                text-gray-900
                mt-3
                mb-5
              "
            >
              Fonctionnalités clés de nos solutions GPS
            </h2>

            <p className="section-description mx-auto max-w-[64ch] text-gray-800">
              Suivez vos véhicules, repérez les variations de carburant et retrouvez
              les informations utiles pour réagir en cas d’incident.
            </p>

          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            <ServiceFeatureCard icon="📍" title="Géolocalisation GPS en temps réel">
              Retrouvez vos véhicules sur la carte et consultez leurs déplacements
              dès que vous en avez besoin.
            </ServiceFeatureCard>
            <ServiceFeatureCard icon="⛽" title="Suivi et contrôle du carburant">
              Suivez la consommation et repérez les variations inhabituelles
              pour mieux maîtriser le coût de vos trajets.
            </ServiceFeatureCard>
            <ServiceFeatureCard icon="🛑" title="Sécurité et immobilisation à distance">
              Renforcez la protection de vos véhicules avec les fonctions de sécurité
              et d’immobilisation disponibles sur les équipements compatibles.
            </ServiceFeatureCard>
            <ServiceFeatureCard icon="🔔" title="Alertes GPS intelligentes">
              Recevez une notification en cas d’excès de vitesse, de sortie de zone
              ou de mouvement inhabituel, selon vos réglages.
            </ServiceFeatureCard>
            <ServiceFeatureCard id="videosurveillance-embarquee" icon="📹" title="Vidéosurveillance embarquée">
              Associez les images de la route et de l’habitacle à la position GPS.
              Consultez la vidéo en direct sur les véhicules équipés et connectés.
            </ServiceFeatureCard>
          </div>

        </div>

        {/* ================================= */}
        {/* BLOC SEO COMPLÉMENTAIRE */}
        {/* ================================= */}

        <div
          className="mt-24 max-w-5xl mx-auto text-center"
          aria-labelledby="solutions-local-title"
        >

          <h2
            id="solutions-local-title"
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-6"
          >
            Des solutions adaptées aux réalités de Kinshasa et de la RDC
          </h2>

          <p className="text-lg text-gray-700 leading-8">
            HESABU accompagne les organisations qui souhaitent mieux suivre
            leurs véhicules, sécuriser leurs actifs et améliorer la gestion
            quotidienne de leur flotte. Nos solutions combinent GPS,
            télématique et technologies IoT pour fournir des informations
            utiles aux responsables de flotte et aux équipes opérationnelles.
          </p>

        </div>

        {/* ================================= */}
        {/* AVANTAGES */}
        {/* ================================= */}

        <div
          className="
            mt-24
            bg-gray-950
            text-white
            rounded-3xl
            p-12
          "
          aria-label="Principales caractéristiques des solutions HESABU"
        >
          <div className="grid md:grid-cols-4 gap-8 text-center">

            <div>
              <p
                className="
                  text-3xl
                  md:text-4xl
                  lg:text-5xl
                  font-bold
                "
              >
                24/7
              </p>

              <p className="mt-2 text-white">
                Surveillance continue
              </p>
            </div>

            <div>
              <p
                className="
                  text-3xl
                  md:text-4xl
                  lg:text-5xl
                  font-bold
                "
              >
                GPS
              </p>

              <p className="mt-2 text-white">
                Géolocalisation en temps réel
              </p>
            </div>

            <div>
              <p
                className="
                  text-3xl
                  md:text-4xl
                  lg:text-5xl
                  font-bold
                "
              >
                IoT
              </p>

              <p className="mt-2 text-white">
                Technologies connectées
              </p>
            </div>

            <div>
              <p
                className="
                  text-3xl
                  md:text-4xl
                  lg:text-5xl
                  font-bold
                "
                aria-hidden="true"
              >
                📈
              </p>

              <p className="mt-2 text-white">
                Optimisation des performances
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default SolutionsSection;
