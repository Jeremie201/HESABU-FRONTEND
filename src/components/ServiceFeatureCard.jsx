export default function ServiceFeatureCard({ id, icon, title, children }) {
  return (
    <article
      id={id}
      tabIndex={id ? -1 : undefined}
      aria-labelledby={id ? `${id}-title` : undefined}
      className="responsive-card scroll-mt-36 rounded-3xl border border-gray-100 bg-white p-6 shadow-lg"
    >
      <div aria-hidden="true" className="mb-4 text-5xl leading-none">
        {icon}
      </div>
      <h3 id={id ? `${id}-title` : undefined} className="mb-3 text-xl font-bold text-gray-900">
        {title}
      </h3>
      <p className="leading-7 text-gray-700">{children}</p>
    </article>
  );
}
