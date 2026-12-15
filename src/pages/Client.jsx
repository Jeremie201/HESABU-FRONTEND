import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SEO from "../components/SEO";

function Client() {
  return (
    <>
      <SEO
        title="Espace Client | HESABU SARLU"
        description="Accédez à votre plateforme HESABU pour le suivi GPS, les rapports de flotte et la vidéo embarquée des véhicules équipés."
        url="https://hesabudrc.com/client"
        noIndex
      />

      <Navbar />

      <main>

        <section
          className="overflow-hidden bg-hesabu-gradient py-20 text-center text-white md:py-32"
          aria-labelledby="client-title"
        >
          <div className="mx-auto max-w-4xl px-6">

            <span
              className="
                uppercase
                font-bold
                tracking-[4px]
              "
            >
              HESABU SARLU
            </span>

            <h1
              id="client-title"
              className="
                text-4xl
                md:text-6xl
                font-bold
                mt-4
                mb-6
              "
            >
              Espace Client
            </h1>

            <p
              className="
                text-lg
                md:text-xl
                max-w-3xl
                mx-auto
                mb-4
                leading-8
              "
            >
              Retrouvez vos véhicules sur la carte, consultez les trajets
              et accédez à vos rapports de flotte en un seul endroit.
            </p>

            <p className="mx-auto mb-8 max-w-3xl text-base/7">
              Si la vidéosurveillance embarquée est activée sur votre compte,
              vous pouvez consulter la vidéo en direct des véhicules équipés.
            </p>

            <a
              href="https://hesabu.trackgpsfleet.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ouvrir la plateforme GPS HESABU dans un nouvel onglet"
              className="
                inline-block
                bg-white
                text-hesabu
                px-8
                py-4
                rounded-xl
                font-bold
                text-lg
                shadow-lg
                hover:bg-gray-100
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-white
                transition
                duration-300
              "
            >
              Ouvrir la plateforme GPS
            </a>

            <p
              className="
                text-sm
                mt-6
              "
            >
              L'accès à la plateforme est réservé aux clients HESABU.
            </p>

          </div>

        </section>

      </main>

      <Footer />
    </>
  );
}

export default Client;
