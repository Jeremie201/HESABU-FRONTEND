const christmasOfferStart = new Date("2026-12-15T00:00:00+01:00");
const christmasOfferEnd = new Date("2027-01-11T00:00:00+01:00");

export const christmasOfferId = "noel-2026";
export const christmasQuoteUrl = `/devis?offre=${christmasOfferId}`;
export const christmasOfferLastDay = new Intl.DateTimeFormat("fr-FR", {
  dateStyle: "long",
  timeZone: "Africa/Kinshasa",
}).format(christmasOfferEnd.getTime() - 1);

export const christmasServices = new Map([
  ["gps", "Module GPS"],
  ["carburant", "Gestion du carburant avec géolocalisation"],
  ["coupure", "Relais de coupure à distance"],
  ["camera", "Caméra embarquée à double objectif"],
]);

export function isChristmasOfferActive(now = new Date()) {
  return now >= christmasOfferStart && now < christmasOfferEnd;
}
