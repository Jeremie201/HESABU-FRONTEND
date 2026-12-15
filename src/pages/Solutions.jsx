import Navbar from "../components/Navbar";
import SolutionsSection from "../components/SolutionsSection";
import Footer from "../components/Footer";
import QuoteSection from "../components/QuoteSection";

import SEO from "../components/SEO";

function Solutions() {
  return (
    <>
      <SEO
        title="Solutions de Gestion de Flotte à Kinshasa et en RDC | HESABU"
        description="Gérez votre flotte en RDC avec HESABU. Géolocalisation GPS, suivi du carburant, télématique et vidéosurveillance embarquée."
        keywords="gestion de flotte Kinshasa, gestion de flotte RDC, solutions GPS Kinshasa, télématique embarquée, IoT véhicule RDC, suivi carburant flotte, sécurité flotte, géolocalisation GPS RDC, HESABU"
        image="https://hesabudrc.com/hesabusend.png"
        url="https://hesabudrc.com/solutions"
      />

      <Navbar />

      <main>

        {/* HERO SOLUTIONS */}

        <section
          className="
            bg-hesabu-gradient
            text-white
            py-16
            md:py-24
          "
          aria-labelledby="solutions-title"
        >
          <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8 text-center">

            <span className="uppercase tracking-[5px] text-white font-semibold">
              HESABU SOLUTIONS
            </span>

            <h1
              id="solutions-title"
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
              Solutions de Gestion
              <br />
              de Flotte et GPS
              <br />
              à Kinshasa et en RDC
            </h1>

            <p className="text-xl text-white max-w-4xl mx-auto leading-8">
              Centralisez la position de vos véhicules, les données de carburant
              et la vidéo embarquée pour décider plus vite au quotidien.
            </p>

            <p className="text-lg text-white max-w-4xl mx-auto leading-8 mt-5">
              Choisissez les fonctions utiles à votre activité, du suivi d’un seul
              véhicule à la gestion d’une flotte de transport.
            </p>

            <div
              className="
                text-center
                grid
                grid-cols-2
                md:grid-cols-4
                gap-8
                mt-16
              "
              aria-label="Fonctionnalités principales des solutions HESABU"
            >
              <div>
                <p className="text-5xl font-bold">
                  GPS
                </p>

                <p className="mt-2 text-white">
                  Suivi en temps réel
                </p>
              </div>

              <div>
                <p
                  className="text-5xl font-bold"
                  aria-hidden="true"
                >
                  ⛽
                </p>

                <p className="mt-2 text-white">
                  Suivi carburant
                </p>
              </div>

              <div>
                <p
                  className="text-5xl font-bold"
                  aria-hidden="true"
                >
                  🔒
                </p>

                <p className="mt-2 text-white">
                  Sécurité véhicule
                </p>
              </div>

              <div>
                <p
                  className="text-5xl font-bold"
                  aria-hidden="true"
                >
                  📊
                </p>

                <p className="mt-2 text-white">
                  Analyse de flotte
                </p>
              </div>

            </div>

          </div>
        </section>

        {/* SECTION SOLUTIONS */}

        <SolutionsSection />

        <QuoteSection headingId="solutions-cta-title">
          Besoin d'une solution de gestion de flotte sur mesure ?
        </QuoteSection>

      </main>

      <Footer />
    </>
  );
}

export default Solutions;
