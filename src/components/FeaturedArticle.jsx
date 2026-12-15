import { Link } from "react-router-dom";

function FeaturedArticle({ article }) {
  return (
    <section className="py-20 bg-hesabu-map">

      <div className="max-w-7xl mx-auto px-6">

        <div
          className="
          grid
          lg:grid-cols-2
          gap-12
          items-center
          bg-hesabu-gradient
          rounded-3xl
          overflow-hidden
          shadow-2xl
          "
        >

          {/* Image */}

          <div className="media-frame aspect-[3/2] min-w-0 lg:aspect-auto lg:self-stretch">

            <img
              src={article.image}
              alt={article.title}
              className="
              w-full
              h-full
              object-cover
              "
              loading="lazy"
              decoding="async"
            />

          </div>

          {/* Texte */}

          <div className="min-w-0 p-5 text-white sm:p-8 lg:p-10 lg:pl-0">

            <span
              className="
              inline-block
              border
              border-white
              px-4
              py-2
              rounded-full
              text-sm
              font-semibold
              mb-6
              "
            >
              ⭐ Article à la une
            </span>

            <h2
              className="
              text-2xl
              sm:text-4xl
              lg:text-5xl
              font-bold
              leading-tight
              mb-6
              "
            >
              {article.title}
            </h2>

            <p
              className="
              text-white
              text-lg
              leading-8
              mb-8
              "
            >
              {article.description}
            </p>

            <div
              className="
              flex
              flex-wrap
              items-center
              gap-4
              text-white
              text-sm
              mb-8
              "
            >

              <span className="font-semibold">
                {article.category}
              </span>

              <span>•</span>

              <span>{article.readTime}</span>

              <span>•</span>

              <span>{article.date}</span>

            </div>

            <Link
              to={article.slug}
              className="
              inline-block
              responsive-action
              bg-white
              text-hesabu
              px-8
              py-4
              rounded-xl
              font-bold
              shadow-lg
              hover:bg-gray-100
              transition
              duration-300
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-white
              "
            >
              Lire l'article →
            </Link>

          </div>

        </div>

      </div>

    </section>
  );
}

export default FeaturedArticle;
