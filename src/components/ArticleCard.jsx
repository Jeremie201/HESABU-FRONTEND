import { Link } from "react-router-dom";

function ArticleCard({ article }) {
  // Nettoie automatiquement le slug :
  // "gestion-flotte" -> "gestion-flotte"
  // "/gestion-flotte" -> "gestion-flotte"
  // "ressources/gestion-flotte" -> "gestion-flotte"
  // "/ressources/gestion-flotte" -> "gestion-flotte"

  const cleanSlug = article.slug
    ?.replace(/^\/+/, "")
    .replace(/^ressources\/+/, "");

  const articleUrl = `/ressources/${cleanSlug}`;

  return (
    <article
      className="
        responsive-card
        bg-white
        rounded-3xl
        overflow-hidden
        border
        border-gray-200
        shadow-lg
      "
    >
      {/* IMAGE */}
      <Link
        to={articleUrl}
        aria-label={`Lire l'article : ${article.title}`}
        className="media-frame focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-hesabu"
      >
        <img
          src={article.image}
          alt={article.title}
          className="
            w-full
            aspect-[3/2]
            object-cover
          "
          loading="lazy"
          decoding="async"
        />
      </Link>

      {/* CONTENU */}
      <div className="p-6">

        {/* CATÉGORIE */}
        <span
          className="
            inline-block
            bg-gray-50
            text-hesabu
            text-sm
            font-semibold
            px-3
            py-1
            rounded-full
            mb-4
          "
        >
          {article.category}
        </span>

        {/* TITRE */}
        <h3
          className="
            text-2xl
            font-bold
            text-gray-900
            mb-4
            leading-snug
          "
        >
          <Link
            to={articleUrl}
            className="
              hover:text-hesabu
              transition
            "
          >
            {article.title}
          </Link>
        </h3>

        {/* DESCRIPTION */}
        <p
          className="
            text-gray-600
            leading-7
            mb-6
          "
        >
          {article.description}
        </p>

        {/* DATE + TEMPS DE LECTURE */}
        <div
          className="
            flex
            justify-between
            items-center
            gap-4
            text-sm
            text-gray-500
            mb-6
          "
        >
          <span>
            {article.date}
          </span>

          <span>
            {article.readTime}
          </span>
        </div>

        {/* BOUTON */}
        <Link
          to={articleUrl}
          className="
            inline-flex
            items-center
            justify-center
            bg-hesabu
            text-white
            px-6
            py-3
            rounded-xl
            font-semibold
            hover:bg-gray-900
            responsive-action
            transition
            duration-300
          "
        >
          Lire l'article →
        </Link>

      </div>
    </article>
  );
}

export default ArticleCard;
