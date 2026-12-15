import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { LuGift } from "react-icons/lu";

import {
  christmasOfferId,
  christmasOfferLastDay,
  isChristmasOfferActive,
} from "../data/christmasOffer";
import { cameraEquipmentId, quoteServices } from "../data/equipment";

function DevisSection() {
  const [loading, setLoading] = useState(false);
  const [searchParams] = useSearchParams();
  const christmasOfferActive = isChristmasOfferActive();
  const isChristmasQuote =
    christmasOfferActive && searchParams.get("offre") === christmasOfferId;
  const equipmentId = searchParams.get("equipement");
  const isCameraQuote = equipmentId === cameraEquipmentId && !searchParams.has("offre");
  const showServiceFirst = isChristmasQuote || isCameraQuote;
  const preselectedService = showServiceFirst
    ? quoteServices.get(equipmentId) ?? ""
    : "";

  const [form, setForm] = useState({
    nom: "",
    entreprise: "",
    email: "",
    telephone: "",
    secteurActivite: "",
    typeVehicule: "",
    nombreVehicules: "",
    service: null,
    message: "",
  });
  const selectedService = form.service ?? preselectedService;

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const envoyer = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const submission = { ...form, service: selectedService };
      const request = isChristmasQuote && isChristmasOfferActive()
        ? {
            ...submission,
            message: ["Demande liée à l’offre de Noël HESABU.", form.message]
              .filter(Boolean)
              .join("\n\n"),
          }
        : submission;

      await axios.post(
        "https://hesabu-o7rs.onrender.com/api/devis",
        request
      );

      toast.success("Demande de devis envoyée avec succès");

      setForm({
        nom: "",
        entreprise: "",
        email: "",
        telephone: "",
        secteurActivite: "",
        typeVehicule: "",
        nombreVehicules: "",
        service: "",
        message: "",
      });
    } catch (error) {
      console.error(error);

      toast.error(
        "Erreur lors de l'envoi de la demande."
      );
    } finally {
      setLoading(false);
    }
  };

  const serviceField = (
    <div className={showServiceFirst ? "md:col-span-2" : undefined}>
      <label
        htmlFor="service"
        className="block font-semibold text-gray-800 mb-2"
      >
        Solution recherchée
      </label>

      <select
        id="service"
        name="service"
        value={selectedService}
        onChange={handleChange}
        className="
          w-full
          border
          border-gray-400
          rounded-xl
          px-3
          py-4
          bg-white
          text-gray-900
          focus:outline-none
          focus:ring-4
          focus:ring-hesabu
          focus:border-hesabu
        "
        required
      >
        <option value="">
          Choisir une solution
        </option>

        <option value={quoteServices.get("gps")}>
          Module GPS
        </option>

        <option value="Module GPS avec relais de coupure à distance">
          Module GPS avec relais de coupure à distance
        </option>

        <option value="Module GPS avec sonde de carburant">
          GPS avec dispositif de détection de niveau de carburant
        </option>

        <option value="Sonde de carburant">
          Dispositif de détection de niveau de carburant
        </option>

        <option value={quoteServices.get("carburant")}>
          Gestion du carburant et GPS
        </option>

        <option value={quoteServices.get("coupure")}>
          Relais de coupure à distance
        </option>

        <option value={quoteServices.get(cameraEquipmentId)}>
          Caméra à double objectif
        </option>

        <option value="Toutes les solutions">
          Toutes les solutions
        </option>
      </select>
    </div>
  );

  return (
    <section
      className={`overflow-hidden bg-hesabu-map [--hesabu-map-size:cover] ${showServiceFirst ? "pb-9 md:pb-14" : "pb-16 md:pb-24"}`}
      aria-labelledby="devis-title"
    >
      <div className={`bg-hesabu-gradient text-white ${showServiceFirst ? "pt-9 pb-4 md:pt-14" : "pt-16 pb-8 md:pt-24"}`}>
        <div className="mx-auto max-w-6xl px-6 text-center md:px-8">

          {isChristmasQuote ? (
            <p className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3.5 py-2 text-sm font-semibold text-hesabu">
              <LuGift aria-hidden="true" className="size-4" />
              Offre valable jusqu’au {christmasOfferLastDay}
            </p>
          ) : (
            <span className="section-kicker uppercase">
              HESABU SARLU
            </span>
          )}

          <h1
            id="devis-title"
            className={`mt-4 mb-4 leading-tight font-extrabold tracking-tight sm:text-5xl lg:text-6xl ${isChristmasQuote ? "text-3xl" : "text-4xl"}`}
          >
            {isChristmasQuote ? (
              "Votre devis de Noël"
            ) : (
              <>
                Demandez un devis GPS
                <br />
                et Gestion de Flotte
                <br />
                à Kinshasa et en RDC
              </>
            )}
          </h1>

          <p
            id={showServiceFirst ? "devis-description" : undefined}
            className={`section-description mx-auto ${showServiceFirst ? "max-w-lg" : "max-w-[64ch]"}`}
          >
            {isChristmasQuote
              ? "Choisissez votre équipement et indiquez combien de véhicules vous souhaitez équiper pour recevoir votre devis de Noël."
              : "Indiquez vos besoins en GPS, en caméra embarquée ou en gestion de flotte. HESABU vous prépare un devis adapté à vos véhicules et à votre activité."}
          </p>

          {christmasOfferActive && !isChristmasQuote && (
            <p className="mx-auto mt-6 max-w-2xl rounded-xl border border-gray-200 bg-gray-50 px-5 py-4 text-hesabu">
              <strong>Offre de Noël HESABU.</strong>{" "}
              Tous nos dispositifs sont en promotion jusqu’au {christmasOfferLastDay}.
            </p>
          )}

        </div>
      </div>

      <div className={`mx-auto max-w-6xl px-6 md:px-8 ${showServiceFirst ? "pt-4" : "pt-6"}`}>
        {/* AVANTAGES */}

        <div hidden={showServiceFirst} className="grid md:grid-cols-3 gap-6 mb-14">

          <article
            className="
              bg-white
              rounded-2xl
              p-7
              shadow-lg
              border
              border-gray-100
              text-center
            "
          >
            <div
              className="text-4xl mb-4"
              aria-hidden="true"
            >
              📍
            </div>

            <h2 className="text-xl font-bold text-gray-900 mb-3">
              Solutions GPS adaptées
            </h2>

            <p className="text-gray-700 leading-7">
              Une solution adaptée au type de véhicule,
              au nombre d’unités et aux besoins de votre activité.
            </p>
          </article>

          <article
            className="
              bg-white
              rounded-2xl
              p-7
              shadow-lg
              border
              border-gray-100
              text-center
            "
          >
            <div
              className="text-4xl mb-4"
              aria-hidden="true"
            >
              🚚
            </div>

            <h2 className="text-xl font-bold text-gray-900 mb-3">
              Gestion de flotte
            </h2>

            <p className="text-gray-700 leading-7">
              Suivi des véhicules, géolocalisation,
              contrôle des opérations et données de flotte.
            </p>
          </article>

          <article
            className="
              bg-white
              rounded-2xl
              p-7
              shadow-lg
              border
              border-gray-100
              text-center
            "
          >
            <div
              className="text-4xl mb-4"
              aria-hidden="true"
            >
              📞
            </div>

            <h2 className="text-xl font-bold text-gray-900 mb-3">
              Accompagnement HESABU
            </h2>

            <p className="text-gray-700 leading-7">
              Notre équipe vous aide à identifier
              la solution adaptée à vos véhicules et à votre projet.
            </p>
          </article>

        </div>

        {/* FORMULAIRE */}

        <div className="max-w-4xl mx-auto">

          <div hidden={showServiceFirst} className="mb-8 text-center text-gray-900">

            <h2
              id="devis-form-title"
              className="mb-4 text-3xl font-bold md:text-4xl"
            >
              Parlez-nous de votre flotte
            </h2>

            <p
              id="devis-form-description"
              className="text-lg/8"
            >
              Précisez le type de véhicule, la taille de votre flotte et la solution recherchée.
            </p>

          </div>

          <form
            onSubmit={envoyer}
            aria-labelledby={showServiceFirst ? "devis-title" : "devis-form-title"}
            aria-describedby={showServiceFirst ? "devis-description" : "devis-form-description"}
            aria-busy={loading}
            className="
              bg-white
              rounded-3xl
              p-4
              sm:p-6
              md:p-10
              shadow-xl
              grid
              grid-cols-1
              gap-6
              md:grid-cols-2
              border
              border-gray-200
            "
          >

            {showServiceFirst && serviceField}

            {/* NOM */}
            <div>
              <label
                htmlFor="nom"
                className="block font-semibold text-gray-800 mb-2"
              >
                Nom complet
              </label>

              <input
                id="nom"
                type="text"
                name="nom"
                placeholder="Votre nom complet"
                value={form.nom}
                onChange={handleChange}
                autoComplete="name"
                className="
                  w-full
                  border
                  border-gray-400
                  rounded-xl
                  p-4
                  text-gray-900
                  placeholder:text-gray-500
                  focus:outline-none
                  focus:ring-4
                  focus:ring-hesabu
                  focus:border-hesabu
                "
                required
              />
            </div>

            {/* ENTREPRISE */}
            <div>
              <label
                htmlFor="entreprise"
                className="block font-semibold text-gray-800 mb-2"
              >
                Entreprise
              </label>

              <input
                id="entreprise"
                type="text"
                name="entreprise"
                placeholder="Nom de votre entreprise"
                value={form.entreprise}
                onChange={handleChange}
                autoComplete="organization"
                className="
                  w-full
                  border
                  border-gray-400
                  rounded-xl
                  p-4
                  text-gray-900
                  placeholder:text-gray-500
                  focus:outline-none
                  focus:ring-4
                  focus:ring-hesabu
                  focus:border-hesabu
                "
              />
            </div>

            {/* SECTEUR */}
            <div>
              <label
                htmlFor="secteurActivite"
                className="block font-semibold text-gray-800 mb-2"
              >
                Secteur d'activité
              </label>

              <select
                id="secteurActivite"
                name="secteurActivite"
                value={form.secteurActivite}
                onChange={handleChange}
                className="
                  w-full
                  border
                  border-gray-400
                  rounded-xl
                  p-4
                  bg-white
                  text-gray-900
                  focus:outline-none
                  focus:ring-4
                  focus:ring-hesabu
                  focus:border-hesabu
                "
                required
              >
                <option value="">
                  Sélectionnez votre secteur
                </option>

                <option value="Transport & Logistique">
                  Transport & Logistique
                </option>

                <option value="BTP / Construction">
                  BTP / Construction
                </option>

                <option value="Distribution">
                  Distribution
                </option>

                <option value="Location de véhicules">
                  Location de véhicules
                </option>

                <option value="Sécurité">
                  Sécurité
                </option>

                <option value="Administration publique">
                  Administration publique
                </option>

                <option value="Agriculture">
                  Agriculture
                </option>

                <option value="Particulier">
                  Particulier
                </option>

                <option value="Autre">
                  Autre
                </option>
              </select>
            </div>

            {/* EMAIL */}
            <div>
              <label
                htmlFor="email"
                className="block font-semibold text-gray-800 mb-2"
              >
                Adresse e-mail
              </label>

              <input
                id="email"
                type="email"
                name="email"
                placeholder="exemple@email.com"
                value={form.email}
                onChange={handleChange}
                autoComplete="email"
                className="
                  w-full
                  border
                  border-gray-400
                  rounded-xl
                  p-4
                  text-gray-900
                  placeholder:text-gray-500
                  focus:outline-none
                  focus:ring-4
                  focus:ring-hesabu
                  focus:border-hesabu
                "
                required
              />
            </div>

            {/* TÉLÉPHONE */}
            <div>
              <label
                htmlFor="telephone"
                className="block font-semibold text-gray-800 mb-2"
              >
                Téléphone
              </label>

              <input
                id="telephone"
                type="tel"
                name="telephone"
                placeholder="+243 XXX XXX XXX"
                value={form.telephone}
                onChange={handleChange}
                autoComplete="tel"
                inputMode="tel"
                className="
                  w-full
                  border
                  border-gray-400
                  rounded-xl
                  p-4
                  text-gray-900
                  placeholder:text-gray-500
                  focus:outline-none
                  focus:ring-4
                  focus:ring-hesabu
                  focus:border-hesabu
                "
                required
              />
            </div>

            {/* TYPE DE VÉHICULE */}
            <div>
              <label
                htmlFor="typeVehicule"
                className="block font-semibold text-gray-800 mb-2"
              >
                Type de véhicule
              </label>

              <select
                id="typeVehicule"
                name="typeVehicule"
                value={form.typeVehicule}
                onChange={handleChange}
                className="
                  w-full
                  border
                  border-gray-400
                  rounded-xl
                  p-4
                  bg-white
                  text-gray-900
                  focus:outline-none
                  focus:ring-4
                  focus:ring-hesabu
                  focus:border-hesabu
                "
                required
              >
                <option value="">
                  Sélectionnez le type de véhicule
                </option>

                <option value="Moto">
                  Moto
                </option>

                <option value="Voiture">
                  Voiture
                </option>

                <option value="Pickup">
                  Pickup
                </option>

                <option value="Camionnette">
                  Camionnette
                </option>

                <option value="Camion">
                  Camion
                </option>

                <option value="Bus">
                  Bus
                </option>

                <option value="Minibus">
                  Minibus
                </option>

                <option value="Engin de chantier">
                  Engin de chantier
                </option>

                <option value="Bateau">
                  Bateau
                </option>

                <option value="Autre">
                  Autre
                </option>
              </select>
            </div>

            {/* NOMBRE DE VÉHICULES */}
            <div>
              <label
                htmlFor="nombreVehicules"
                className="block font-semibold text-gray-800 mb-2"
              >
                Nombre de véhicules
              </label>

              <input
                id="nombreVehicules"
                type="number"
                name="nombreVehicules"
                placeholder="Ex. 10"
                value={form.nombreVehicules}
                onChange={handleChange}
                min="1"
                inputMode="numeric"
                className="
                  w-full
                  border
                  border-gray-400
                  rounded-xl
                  p-4
                  text-gray-900
                  placeholder:text-gray-500
                  focus:outline-none
                  focus:ring-4
                  focus:ring-hesabu
                  focus:border-hesabu
                "
                required
              />
            </div>

            {!showServiceFirst && serviceField}

            {/* MESSAGE */}
            <div className="md:col-span-2">
              <label
                htmlFor="message"
                className="block font-semibold text-gray-800 mb-2"
              >
                Informations complémentaires
              </label>

              <textarea
                id="message"
                rows="5"
                name="message"
                placeholder="Décrivez votre besoin, votre activité ou les fonctionnalités recherchées..."
                value={form.message}
                onChange={handleChange}
                className="
                  w-full
                  border
                  border-gray-400
                  rounded-xl
                  p-4
                  text-gray-900
                  placeholder:text-gray-500
                  resize-y
                  focus:outline-none
                  focus:ring-4
                  focus:ring-hesabu
                  focus:border-hesabu
                "
              />
            </div>

            {/* RÉCAPITULATIF */}

            <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5 md:col-span-2">

              <h3 className="font-bold text-lg text-gray-900 mb-4">
                Récapitulatif de votre demande
              </h3>

              <div className="space-y-2 text-gray-700">

                <p>
                  <strong>Nom :</strong>{" "}
                  {form.nom || "-"}
                </p>

                <p>
                  <strong>Entreprise :</strong>{" "}
                  {form.entreprise || "-"}
                </p>

                <p>
                  <strong>Secteur :</strong>{" "}
                  {form.secteurActivite || "-"}
                </p>

                <p>
                  <strong>Type de véhicule :</strong>{" "}
                  {form.typeVehicule || "-"}
                </p>

                <p>
                  <strong>Nombre de véhicules :</strong>{" "}
                  {form.nombreVehicules || "-"}
                </p>

                <p>
                  <strong>Solution :</strong>{" "}
                  {selectedService || "-"}
                </p>

              </div>

            </div>

            {/* BOUTON */}
            <button
              type="submit"
              disabled={loading}
              className="
                bg-hesabu
                hover:bg-gray-900
                transition
                text-white
                px-8
                py-4
                rounded-xl
                font-bold
                w-full
                md:col-span-2
                focus:outline-none
                focus:ring-4
                focus:ring-hesabu
                disabled:opacity-50
                disabled:cursor-not-allowed
              "
            >
              {loading
                ? "Envoi en cours..."
                : "Envoyer la demande de devis"}
            </button>

          </form>

        </div>

        {/* TEXTE LOCAL / SEO */}

        <div
          className="mx-auto mt-20 max-w-5xl text-center text-gray-900"
          aria-labelledby="devis-local-title"
        >

          <h2
            id="devis-local-title"
            className="mb-6 text-3xl font-bold md:text-4xl"
          >
            Devis GPS pour véhicules et flottes à Kinshasa
          </h2>

          <p className="text-lg/8">
            D’un véhicule particulier à une flotte de transport, nous vous aidons à
            choisir les équipements et les services utiles à votre activité en RDC.
          </p>

        </div>

      </div>
    </section>
  );
}

export default DevisSection;
