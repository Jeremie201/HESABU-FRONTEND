import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import ChristmasOffer from "../components/ChristmasOffer";
import WhyChooseUs from "../components/WhyChooseUs";
import Footer from "../components/Footer";
import SEO from "../components/SEO";
import { isChristmasOfferActive } from "../data/christmasOffer";

function Home() {
  const christmasActive = isChristmasOfferActive();

  return (
    <>
      <SEO
        title="HESABU SARLU | GPS et Gestion de Flotte à Kinshasa et en RDC"
        description="HESABU SARLU propose à Kinshasa et en République Démocratique du Congo des solutions GPS, de géolocalisation, de suivi de véhicules, de télématique et de gestion intelligente de flotte."
        keywords="GPS Kinshasa, GPS RDC, gestion de flotte Kinshasa, gestion de flotte RDC, géolocalisation Kinshasa, suivi véhicule RDC, télématique RDC, HESABU SARLU"
        image="https://hesabudrc.com/hesabusend.png"
        url="https://hesabudrc.com/"
      />

      <Navbar />

      <main>
        {christmasActive && <ChristmasOffer />}

        <Hero followsChristmasOffer={christmasActive} />

        <WhyChooseUs />
      </main>

      <Footer />
    </>
  );
}

export default Home;
