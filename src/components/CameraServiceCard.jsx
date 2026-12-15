import { LuVideo } from "react-icons/lu";
import { Link } from "react-router-dom";

import { cameraQuoteUrl } from "../data/equipment";

export default function CameraServiceCard({ className, children }) {
  return (
    <article
      id="videosurveillance-embarquee"
      tabIndex={-1}
      aria-labelledby="camera-service-title"
      className={`responsive-card grid scroll-mt-36 gap-4 rounded-2xl border border-gray-200 bg-white p-5 sm:col-span-2 sm:grid-cols-[auto_minmax(0,1fr)] sm:p-7 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:items-center ${className}`}
    >
      <span className="grid size-12 place-items-center rounded-xl bg-gray-50 text-hesabu">
        <LuVideo aria-hidden="true" className="size-6" />
      </span>

      <div>
        <h3 id="camera-service-title" className="text-xl font-bold text-gray-950 sm:text-2xl">
          Vidéosurveillance embarquée
        </h3>
        <p className="mt-2 max-w-2xl text-base/7 text-gray-700">{children}</p>
      </div>

      <Link
        to={cameraQuoteUrl}
        className="responsive-action inline-flex min-h-11 items-center justify-center justify-self-start rounded-lg bg-hesabu px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-gray-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hesabu sm:col-start-2 lg:col-start-auto"
      >
        Demander un devis caméra
      </Link>
    </article>
  );
}
