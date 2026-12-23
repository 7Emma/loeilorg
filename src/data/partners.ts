export type PartnerEmblem =
  | "aperture"
  | "hexagon"
  | "stage"
  | "couture"
  | "arch"
  | "gastronomy";

export type PartnerItem = {
  id: string;
  name: string;
  wordmark: string;
  submark: string;
  emblem: PartnerEmblem;
  /** Optionnel : déposer le vrai logo dans public/images/partenaires/<fichier>.png */
  logo?: string;
  url?: string;
};

export const partners: PartnerItem[] = [
  {
    id: "davinart",
    name: "Davinart",
    wordmark: "DAVINART",
    submark: "Photographie & Film",
    emblem: "aperture",
    url: "https://www.tiktok.com/@davinart0",
  },
  {
    id: "hdr-studio",
    name: "HDR Studio",
    wordmark: "HDR STUDIO",
    submark: "Reportage & Mariages",
    emblem: "hexagon",
  },
];
