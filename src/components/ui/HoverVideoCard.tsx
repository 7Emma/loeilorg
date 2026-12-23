"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { LocalVideo } from "@/data/videos";

export type VideoAspect = "tall" | "portrait" | "wide" | "square";

export default function HoverVideoCard({
  video,
  aspect = "portrait",
  autoLoopVisible = false,
  className = "",
}: {
  video: LocalVideo;
  aspect?: VideoAspect;
  /** Pour les séquences sensorielles / calmes : démarre silencieusement à l'écran */
  autoLoopVisible?: boolean;
  className?: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLVideoElement>(null);
  const [hovered, setHovered] = useState(false);
  const [inView, setInView] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  // Intersection Observer : met en pause hors écran pour préserver la fluidité
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? false;
        setInView(visible);
        if (!visible) {
          previewRef.current?.pause();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Lance / met en pause l'aperçu silencieux
  const shouldPlayPreview =
    (hovered || (autoLoopVisible && inView)) && !lightboxOpen;

  useEffect(() => {
    const vid = previewRef.current;
    if (!vid) return;
    if (shouldPlayPreview) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, [shouldPlayPreview]);

  // Touche Échap pour fermer la modale cinéma
  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
    };
    const html = document.documentElement;
    const prevOverflowY = html.style.overflowY;
    html.style.overflowY = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      html.style.overflowY = prevOverflowY;
      document.removeEventListener("keydown", onKey);
    };
  }, [lightboxOpen]);

  return (
    <>
      <div
        ref={cardRef}
        className={`hvideo-card hvideo-${aspect}${hovered ? " is-hovered" : ""}${className ? ` ${className}` : ""}`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <button
          type="button"
          className="hvideo-trigger"
          onClick={() => setLightboxOpen(true)}
          aria-label={`Regarder la vidéo : ${video.title}`}
        >
          {/* Image poster réelle */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={video.poster}
            alt={video.title}
            loading="lazy"
            className="hvideo-poster"
          />

          {/* Aperçu vidéo HTML5 chargé uniquement au survol / visibilité */}
          {(hovered || (autoLoopVisible && inView)) && (
            <video
              ref={previewRef}
              src={video.src}
              poster={video.poster}
              aria-hidden="true"
              muted
              loop
              playsInline
              preload="none"
              onCanPlay={() => setVideoReady(true)}
              className={`hvideo-preview${videoReady && shouldPlayPreview ? " is-playing" : ""}`}
            />
          )}

          <div className="hvideo-veil" aria-hidden="true" />

          <span className="hvideo-badge">{video.badge}</span>

          <span className="hvideo-play-ring" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5.14v14l11-7-11-7z" />
            </svg>
          </span>

          <div className="hvideo-caption">
            <h3>{video.title}</h3>
            <p>{video.subtitle}</p>
          </div>
        </button>
      </div>

      {/* Modale Cinéma plein écran (avec le son) */}
      {lightboxOpen && (
        <div
          className="cinema-modal"
          role="dialog"
          aria-modal="true"
          aria-label={video.title}
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="cinema-modal-box"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="cinema-modal-close"
              onClick={() => setLightboxOpen(false)}
              aria-label="Fermer la vidéo"
            >
              ✕
            </button>

            <div className="cinema-modal-player">
              <video
                src={video.src}
                poster={video.poster}
                controls
                autoPlay
                playsInline
                className="cinema-modal-video"
              />
            </div>

            <div className="cinema-modal-meta">
              <div>
                <span className="kicker">{video.badge}</span>
                <h3>{video.title}</h3>
                <p>{video.subtitle}</p>
              </div>
              <Link
                href={video.ctaHref}
                className="btn btn-orange btn-sm"
                onClick={() => setLightboxOpen(false)}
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
