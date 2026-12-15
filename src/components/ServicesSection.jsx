import mapBg from "../assets/map-bg.webp";
import ServiceFeatureCard from "./ServiceFeatureCard";

function ServicesSection() {
  return (
    <section
      className="relative py-24 overflow-hidden"
      style={{
        backgroundImage: `url(${mapBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
      aria-labelledby="services-expertise-title"
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-white/70 backdrop-blur-[1px]"></div>

      <div
        className="
          relative
          z-10
          max-w-7xl
          mx-auto
          px-6
          md:px-8
        "
      >
        {/* TITRE */}
        <div className="text-center mb-16">

          <span className="section-kicker text-hesabu uppercase">
            Nos expertises
          </span>

          <h2
            id="services-expertise-title"
            className="
              text-3xl
              sm:text-4xl
              lg:text-5xl
              font-bold
              text-gray-900
              mt-3
              mb-4
            "
          >
            Services GPS et Gestion de Flotte à Kinshasa et en RDC
          </h2>

          <p className="section-description mx-auto max-w-[64ch] text-gray-800">
            Choisissez les services et équipements qui vous aident à localiser vos véhicules,
            à renforcer leur sécurité et à simplifier le suivi au quotidien.
          </p>

        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <ServiceFeatureCard icon="📍" title="Géolocalisation GPS des véhicules">
            Localisez vos véhicules en temps réel et retrouvez l’historique de leurs
            trajets depuis une même interface.
          </ServiceFeatureCard>
          <ServiceFeatureCard id="suivi-carburant" icon="⛽" title="Suivi et contrôle du carburant">
            Surveillez les niveaux et la consommation de vos véhicules équipés.
            Repérez les variations inhabituelles pour mieux maîtriser vos dépenses.
          </ServiceFeatureCard>
          <ServiceFeatureCard icon="🔒" title="Sécurité anti-vol et protection automobile">
            Réagissez plus vite à un mouvement inhabituel grâce à la localisation,
            aux alertes et aux fonctions de protection de l’équipement installé.
          </ServiceFeatureCard>
          <ServiceFeatureCard id="videosurveillance-embarquee" icon="📹" title="Vidéosurveillance embarquée">
            Visualisez la route et l’habitacle avec une caméra à double objectif.
            Consultez la vidéo en direct lorsque le véhicule est connecté.
          </ServiceFeatureCard>
          <ServiceFeatureCard icon="🚚" title="Gestion intelligente de flotte">
            Suivez les trajets, les arrêts et l’utilisation de vos véhicules pour
            mieux organiser vos tournées et maîtriser vos coûts.
          </ServiceFeatureCard>
          <ServiceFeatureCard icon="🔔" title="Alertes GPS intelligentes">
            Recevez les alertes qui comptent pour votre activité, des excès de
            vitesse aux sorties de zone et aux arrêts prolongés.
          </ServiceFeatureCard>
          <ServiceFeatureCard icon="🛠️" title="Maintenance préventive de flotte">
            Planifiez les entretiens et programmez vos rappels pour réduire les
            immobilisations de vos véhicules.
          </ServiceFeatureCard>
          <ServiceFeatureCard icon="📞" title="Installation et assistance GPS">
            Notre équipe installe vos équipements et vous accompagne dans leur
            prise en main, à Kinshasa et en RDC.
          </ServiceFeatureCard>
        </div>

        {/* BLOC TEXTE SEO COMPLÉMENTAIRE */}
        <div
          className="mt-20 max-w-5xl mx-auto text-center"
          aria-labelledby="services-activity-title"
        >

          <h2
            id="services-activity-title"
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-6"
          >
            Une solution GPS adaptée à chaque activité
          </h2>

          <p className="text-lg text-gray-700 leading-8">
            Voiture particulière, camion ou engin de chantier, notre équipe vous aide
            à choisir un équipement adapté à l’usage de vos véhicules en RDC.
          </p>

        </div>

      </div>

    </section>
  );
}

export default ServicesSection;
