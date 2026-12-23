export type VideoCategory =
  | "scenographie"
  | "mariages"
  | "dots"
  | "artistes"
  | "beaute"
  | "maison";

export type LocalVideo = {
  slug: string;
  title: string;
  subtitle: string;
  category: VideoCategory;
  badge: string;
  src: string;
  poster: string;
  ctaHref: string;
};

const v = (slug: string) => ({
  src: `/videos/${slug}.mp4`,
  poster: `/videos/posters/${slug}.jpg`,
});

export const videos: LocalVideo[] = [
  // ── SCÉNOGRAPHIE & DÉCORATION ─────────────────────────────
  {
    slug: "salle-mariage",
    title: "Grande salle de réception",
    subtitle: "Drapés aériens, tables dressées et mise en lumière féerique.",
    category: "scenographie",
    badge: "Scénographie",
    ...v("salle-mariage"),
    ctaHref: "/reservation?service=decoration&univers=evenementiel",
  },
  {
    slug: "reception-drone",
    title: "Réception en plein air — Vue drone",
    subtitle: "Aménagement monumental, piste centrale et allée fleurie.",
    category: "scenographie",
    badge: "Grand Format · Drone",
    ...v("reception-drone"),
    ctaHref: "/reservation?service=mariages&univers=evenementiel",
  },
  {
    slug: "trone-floral",
    title: "Trône d’honneur & arche florale",
    subtitle: "Scénographie extérieure mêlant architecture dorée et fleurs fraîches.",
    category: "scenographie",
    badge: "Décoration florale",
    ...v("trone-floral"),
    ctaHref: "/reservation?service=decoration&univers=evenementiel",
  },
  {
    slug: "art-de-la-table",
    title: "L’art de la table",
    subtitle: "Assiettes noires et dorées, sets tissés et verrerie cristalline.",
    category: "scenographie",
    badge: "Détail & Table",
    ...v("art-de-la-table"),
    ctaHref: "/reservation?service=decoration&univers=evenementiel",
  },
  {
    slug: "arche-florale",
    title: "Arche florale & lustre cristal",
    subtitle: "Compositions pastel et voilages suspendus pour l’entrée des mariés.",
    category: "scenographie",
    badge: "Art Floral",
    ...v("arche-florale"),
    ctaHref: "/reservation?service=decoration&univers=evenementiel",
  },

  // ── ARTISTES INVITÉS & SHOWS LIVE ─────────────────────────
  {
    slug: "singuila-arrivee",
    title: "Singuila (Docteur Love) — L’arrivée",
    subtitle: "Accueil VIP et booking artistique international pour un mariage signé L’Œil Org.",
    category: "artistes",
    badge: "Artiste invité · Live",
    ...v("singuila-arrivee"),
    ctaHref: "/reservation?service=mariages&univers=evenementiel",
  },
  {
    slug: "singuila-gala",
    title: "Singuila au cœur de la réception",
    subtitle: "Présence scénique et moment inoubliable offert aux mariés et à leurs invités.",
    category: "artistes",
    badge: "Gala & Booking",
    ...v("singuila-gala"),
    ctaHref: "/reservation?service=mariages&univers=evenementiel",
  },
  {
    slug: "sessime-live",
    title: "Sessimè en prestation live",
    subtitle: "Voix d’exception et énergie vibrante sur la scène d’une réception L’Œil Org.",
    category: "artistes",
    badge: "Show Live · Bénin",
    ...v("sessime-live"),
    ctaHref: "/reservation?service=mariages&univers=evenementiel",
  },
  {
    slug: "show-live-scene",
    title: "Performance live sous les drapés",
    subtitle: "Direction sonore, éclairage scénique et concert privé pour vos invités.",
    category: "artistes",
    badge: "Musique Live",
    ...v("show-live-scene"),
    ctaHref: "/reservation?service=mariages&univers=evenementiel",
  },

  // ── MARIAGES, ÉMOTION & CORTÈGE ───────────────────────────
  {
    slug: "essayage-robe-emotion",
    title: "L’émotion de l’essayage",
    subtitle: "« Les larmes parlent parfois mieux que les mots » — accompagnement de la mariée.",
    category: "mariages",
    badge: "Accompagnement Mariée",
    ...v("essayage-robe-emotion"),
    ctaHref: "/reservation?service=mariages&univers=evenementiel",
  },
  {
    slug: "demoiselles-honneur",
    title: "La mariée & ses demoiselles d’honneur",
    subtitle: "Harmonie des tenues, chorégraphie et complicité avant l’entrée en salle.",
    category: "mariages",
    badge: "Cortège d’honneur",
    ...v("demoiselles-honneur"),
    ctaHref: "/reservation?service=choregraphie&univers=evenementiel",
  },
  {
    slug: "preparatifs-mariee",
    title: "Préparatifs sous les palmiers",
    subtitle: "Matinée détendue et mise en beauté collective avant le grand moment.",
    category: "mariages",
    badge: "Coulisses Jour J",
    ...v("preparatifs-mariee"),
    ctaHref: "/reservation?service=maquillage-mariee&univers=beaute",
  },
  {
    slug: "detail-mariee",
    title: "Silhouettes & finitions nuptiales",
    subtitle: "Chaque détail de la robe, des accessoires et de la démarche mis en lumière.",
    category: "mariages",
    badge: "Détails Mariée",
    ...v("detail-mariee"),
    ctaHref: "/reservation?service=maquillage-mariee&univers=beaute",
  },

  // ── DOTS TRADITIONNELLES ──────────────────────────────────
  {
    slug: "dot-entree-royale",
    title: "Entrée royale du cortège",
    subtitle: "Faste traditionnel, tissus brodés et orchestration protocolaire.",
    category: "dots",
    badge: "Dot Royale",
    ...v("dot-entree-royale"),
    ctaHref: "/reservation?service=dots&univers=evenementiel",
  },
  {
    slug: "dot-couple",
    title: "Couple en tenues traditionnelles",
    subtitle: "« La dot, ce n’est pas qu’une cérémonie… c’est toute une histoire ! »",
    category: "dots",
    badge: "Tradition & Élégance",
    ...v("dot-couple"),
    ctaHref: "/reservation?service=dots&univers=evenementiel",
  },
  {
    slug: "dot-tenue-royale",
    title: "Allure & patrimoine béninois",
    subtitle: "Mise en valeur des parures royales et du cortège familial.",
    category: "dots",
    badge: "Patrimoine",
    ...v("dot-tenue-royale"),
    ctaHref: "/reservation?service=dots&univers=evenementiel",
  },

  // ── INSTITUT DE BEAUTÉ ────────────────────────────────────
  {
    slug: "onglerie-detail",
    title: "Précision & Nail Art",
    subtitle: "Finitions soignées, brillance et textures réalisées à notre institut de Gbèdjromèdé.",
    category: "beaute",
    badge: "Institut · Onglerie",
    ...v("onglerie-detail"),
    ctaHref: "/reservation?service=manucure&univers=beaute",
  },

  // ── LA MAISON & DIRECTION (LES DEUX PDG) ──────────────────
  {
    slug: "pdg-direction-1",
    title: "La vision de la Direction",
    subtitle: "Rencontre avec la co-fondatrice de L’Œil Org dans nos bureaux de Cotonou.",
    category: "maison",
    badge: "Direction · PDG",
    ...v("pdg-direction-1"),
    ctaHref: "/reservation",
  },
  {
    slug: "pdg-direction-2",
    title: "L’exigence au quotidien",
    subtitle: "Parole de la co-dirigeante sur notre accompagnement sur mesure.",
    category: "maison",
    badge: "Direction · PDG",
    ...v("pdg-direction-2"),
    ctaHref: "/reservation",
  },
  {
    slug: "visite-siege",
    title: "Visite du siège à Gbèdjromèdé",
    subtitle: "De la façade vitrée jusqu’à nos espaces d’accueil à Cotonou.",
    category: "maison",
    badge: "La Maison · Cotonou",
    ...v("visite-siege"),
    ctaHref: "/contact",
  },
];

export function getVideo(slug: string): LocalVideo | undefined {
  return videos.find((item) => item.slug === slug);
}
