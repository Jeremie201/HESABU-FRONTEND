export const cameraEquipmentId = "camera";
export const cameraQuoteUrl = `/devis?equipement=${cameraEquipmentId}`;

export const quoteServices = new Map([
  ["gps", "Module GPS"],
  ["carburant", "Gestion du carburant avec géolocalisation"],
  ["coupure", "Relais de coupure à distance"],
  [cameraEquipmentId, "Caméra embarquée à double objectif"],
]);
