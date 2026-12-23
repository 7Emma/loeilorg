"use client";

import { useState } from "react";
import HoverVideoCard from "@/components/ui/HoverVideoCard";
import { videos, type VideoCategory } from "@/data/videos";

const FILTERS: { key: "all" | VideoCategory; label: string }[] = [
  { key: "all", label: "Tout voir" },
  { key: "scenographie", label: "Scénographie" },
  { key: "artistes", label: "Artistes Live" },
  { key: "mariages", label: "Mariages & Émotion" },
  { key: "dots", label: "Dots Royales" },
  { key: "beaute", label: "Institut Beauté" },
  { key: "maison", label: "La Maison & PDG" },
];

export default function LookbookShowroom() {
  const [active, setActive] = useState<"all" | VideoCategory>("all");

  const list =
    active === "all" ? videos : videos.filter((v) => v.category === active);

  return (
    <div id="videos" className="lookbook-wrap">
      <div className="gallery-heading">
        <div className="gallery-heading-rule">
          <span aria-hidden="true" />
          <span className="kicker">Lookbook Cinéma · L&apos;Œil Org</span>
          <span aria-hidden="true" />
        </div>
        <h2>
          Nos créations <em>en mouvement</em>
        </h2>
        <p>
          Touchez ou cliquez sur une séquence pour ouvrir le film en grand
          format avec le son.
        </p>
      </div>

      <div
        className="catalog-tabs"
        role="group"
        aria-label="Filtrer les films"
        style={{ marginBottom: 48 }}
      >
        {FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            aria-pressed={active === f.key}
            className={`catalog-tab${active === f.key ? " active" : ""}`}
            onClick={() => setActive(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Grille asymétrique éditoriale : la 1re vidéo est plus large pour casser la monotonie */}
      <div className="lookbook-grid">
        {list.map((video, idx) => (
          <HoverVideoCard
            key={video.slug}
            video={video}
            aspect={idx % 5 === 0 && list.length > 2 ? "wide" : "portrait"}
            className={
              idx % 5 === 0 && list.length > 2 ? "lookbook-span-2" : ""
            }
          />
        ))}
      </div>
    </div>
  );
}
