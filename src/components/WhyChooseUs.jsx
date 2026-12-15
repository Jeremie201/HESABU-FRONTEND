import { LuChartNoAxesCombined, LuFuel, LuRoute, LuShieldCheck } from "react-icons/lu";

const benefits = [
  {
    icon: LuFuel,
    title: "Maîtrisez vos coûts",
    description: "Repérez les variations de carburant et les trajets inutiles.",
  },
  {
    icon: LuRoute,
    title: "Organisez vos trajets",
    description: "Consultez l’historique des déplacements pour mieux planifier les missions.",
  },
  {
    icon: LuShieldCheck,
    title: "Protégez vos véhicules",
    description: "Recevez des alertes pour réagir en cas de déplacement inhabituel.",
  },
  {
    icon: LuChartNoAxesCombined,
    title: "Suivez votre activité",
    description: "Centralisez les données de votre flotte dans un même tableau de bord.",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      className="border-t border-gray-200 bg-hesabu-map"
      aria-labelledby="why-hesabu-title"
    >
      <div className="mx-auto max-w-7xl px-6 py-14 sm:py-16 md:px-8">
        <h2 id="why-hesabu-title" className="text-2xl font-bold tracking-tight text-gray-950 sm:text-3xl">
          Ce que HESABU simplifie au quotidien
        </h2>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(({ icon: Icon, title, description }) => (
            <article key={title} className="rounded-xl border border-gray-200 bg-white p-5">
              <Icon aria-hidden="true" className="mb-3 size-6 text-hesabu" />
              <h3 className="text-lg font-bold text-gray-950">{title}</h3>
              <p className="mt-2 text-base/6 text-gray-700">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
