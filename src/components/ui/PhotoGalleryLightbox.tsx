"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export type RealPhoto = {
  src: string;
  title: string;
  caption: string;
};

export default function PhotoGalleryLightbox({
  photos,
}: {
  photos: RealPhoto[];
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveIndex(null);
      } else if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % photos.length,
        );
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % photos.length,
        );
      }
    };
    const html = document.documentElement;
    const prevOverflowY = html.style.overflowY;
    html.style.overflowY = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      html.style.overflowY = prevOverflowY;
      document.removeEventListener("keydown", onKey);
    };
  }, [activeIndex, photos.length]);

  const goPrev = () =>
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length,
    );

  const goNext = () =>
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % photos.length,
    );

  return (
    <>
      <div className="project-grid">
        {photos.map((photo, index) => (
          <button
            type="button"
            className="project-card photo-card-btn"
            key={photo.src}
            onClick={() => setActiveIndex(index)}
            aria-label={`Agrandir la photo : ${photo.title}`}
          >
            <div className="photo-card-media">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.src}
                alt={photo.title}
                loading="lazy"
                style={{ objectPosition: "center 22%" }}
              />
              <span className="photo-card-zoom" aria-hidden="true">
                Agrandir ⤢
              </span>
            </div>
            <div className="card-copy">
              <span className="kicker">{photo.caption}</span>
              <h3>{photo.title}</h3>
            </div>
          </button>
        ))}
      </div>

      {activePhoto && activeIndex !== null && (
        <div
          className="cinema-modal"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="cinema-modal-box photo-modal-box"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="cinema-modal-close"
              onClick={() => setActiveIndex(null)}
              aria-label="Fermer la photo"
            >
              ✕
            </button>

            <div className="photo-modal-stage">
              <button
                type="button"
                className="photo-modal-nav photo-modal-prev"
                onClick={goPrev}
                aria-label="Photo précédente"
              >
                ‹
              </button>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activePhoto.src}
                alt={activePhoto.title}
                className="photo-modal-img"
              />
              <button
                type="button"
                className="photo-modal-nav photo-modal-next"
                onClick={goNext}
                aria-label="Photo suivante"
              >
                ›
              </button>
            </div>

            <div className="cinema-modal-meta">
              <div>
                <span className="kicker">
                  {activePhoto.caption} · {activeIndex + 1} / {photos.length}
                </span>
                <h3>{activePhoto.title}</h3>
              </div>
              <Link
                href="/reservation"
                className="btn btn-orange btn-sm"
                onClick={() => setActiveIndex(null)}
              >
                Prendre rendez-vous ↗
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
