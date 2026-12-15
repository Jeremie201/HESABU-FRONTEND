import Navbar from "../components/Navbar";
import ServicesSection from "../components/ServicesSection";
import Footer from "../components/Footer";
import QuoteSection from "../components/QuoteSection";
import SEO from "../components/SEO";

function Services() {
  return (
    <>
      <SEO
        title="Services GPS et Géolocalisation à Kinshasa et en RDC | HESABU"
        description="Découvrez les services HESABU à Kinshasa et en RDC. Suivi GPS, gestion de flotte, suivi du carburant et vidéosurveillance embarquée."
        keywords="services GPS Kinshasa, GPS RDC, géolocalisation véhicule Kinshasa, gestion de flotte RDC, suivi GPS véhicules, télématique RDC, sécurité anti-vol, suivi carburant, IoT Kinshasa"
        image="https://hesabudrc.com/hesabusend.png"
        url="https://hesabudrc.com/services"
      />

      <Navbar />

      <main>

        {/* HERO SERVICES */}

        <section
          className="
            bg-hesabu-gradient
            text-white
            py-16
            md:py-24
          "
          aria-labelledby="services-title"
        >
          <div
            className="
              relative
              z-10
              max-w-7xl
              mx-auto
              px-6
              md:px-8
              text-center
            "
          >
            <span className="uppercase tracking-[5px] text-white font-semibold">
              HESABU SERVICES
            </span>

            <h1
              id="services-title"
              className="
                text-4xl
                sm:text-5xl
                lg:text-7xl
                font-extrabold
                mt-4
                mb-6
                leading-tight
              "
            >
              Services GPS
              <br />
              et Géolocalisation
              <br />
              à Kinshasa et en RDC
            </h1>

            <p
              className="
                text-xl
                text-white
                max-w-4xl
                mx-auto
                leading-8
              "
            >
              Retrouvez vos véhicules en temps réel, recevez vos alertes et
              gardez le contrôle de vos déplacements depuis une même plateforme.
            </p>

            <p
              className="
                text-lg
                text-white
                max-w-4xl
                mx-auto
                leading-8
                mt-5
              "
            >
              Notre équipe à Kinshasa vous conseille et installe les équipements
              adaptés à vos besoins, du boîtier GPS à la caméra embarquée.
            </p>

            <div
              className="
                grid
                grid-cols-2
                md:grid-cols-4
                gap-6
                md:gap-8
                mt-12
                md:mt-16
              "
              aria-label="Principales caractéristiques des services HESABU"
            >
              <div>
                <p
                  className="
                    text-3xl
                    sm:text-4xl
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
                    sm:text-4xl
                    lg:text-5xl
                    font-bold
                  "
                >
                  GPS
                </p>

                <p className="mt-2 text-white">
                  Suivi en temps réel
                </p>
              </div>

              <div>
                <p
                  className="
                    text-3xl
                    sm:text-4xl
                    lg:text-5xl
                    font-bold
                  "
                >
                  IoT
                </p>

                <p className="mt-2 text-white">
                  Véhicules connectés
                </p>
              </div>

              <div>
                <p
                  className="
                    text-3xl
                    sm:text-4xl
                    lg:text-5xl
                    font-bold
                  "
                  aria-hidden="true"
                >
                  📈
                </p>

                <p className="mt-2 text-white">
                  Performance de flotte
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* LISTE DES SERVICES */}

        <ServicesSection />

        <QuoteSection headingId="services-cta-title">
          Besoin d'une solution GPS adaptée à votre flotte ?
        </QuoteSection>

      </main>

      <Footer />
    </>
  );
}

export default Services;
