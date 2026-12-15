import { Link } from "react-router-dom";

export default function QuoteSection({ headingId, children }) {
  return (
    <section
      className="bg-hesabu-gradient py-16 text-center text-white md:py-22"
      aria-labelledby={headingId}
    >
      <div className="mx-auto max-w-5xl px-6 md:px-8">
        <h2 id={headingId} className="text-3xl font-bold md:text-5xl">
          {children}
        </h2>
        <p className="section-description mx-auto mt-5 max-w-[62ch]">
          Présentez-nous vos véhicules et les équipements qui vous intéressent.
          Notre équipe vous prépare un devis adapté à votre activité.
        </p>
        <Link
          to="/devis"
          className="responsive-action mt-7 inline-flex min-h-12 items-center justify-center rounded-xl bg-white px-7 py-3.5 font-bold text-hesabu transition-colors hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          Demander un devis
        </Link>
      </div>
    </section>
  );
}
