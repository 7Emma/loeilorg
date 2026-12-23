"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import "./EditorialHero.css";

export default function CinemaBanner({
  src,
  poster,
  kicker,
  title,
  emphasis,
  subtitle,
  ctaLabel,
  ctaHref,
  editorialWave = false,
  as = "h2",
}: {
  src: string;
  poster: string;
  kicker: string;
  title: string;
  emphasis?: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
  /** Ajoute le filet doré + onde crème organique en bas (ex. Hero de /evenementiel) */
  editorialWave?: boolean;
  /** Niveau sémantique du titre ("h1" lorsque la bannière sert d'en-tête principal de page) */
  as?: "h1" | "h2";
}) {
  const Heading = as;
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [ready, setReady] = useState(false);

  // Intersection Observer : charge et joue uniquement quand la section est visible
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        const isVisible = entries[0]?.isIntersecting ?? false;
        if (isVisible) {
          setShouldLoad(true);
          videoRef.current?.play().catch(() => {});
        } else {
          videoRef.current?.pause();
        }
      },
      { threshold: 0.15, rootMargin: "120px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="cinema-banner">
      {/* Image poster nette instantanée */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={poster}
        alt=""
        aria-hidden="true"
        className="cinema-banner-poster"
      />

      {/* Vidéo muette en boucle, fondu d'entrée dès qu'elle est prête */}
      {shouldLoad && (
        <video
          ref={videoRef}
          className={`cinema-banner-video${ready ? " is-ready" : ""}`}
          src={src}
          poster={poster}
          aria-hidden="true"
          muted
          loop
          playsInline
          autoPlay
          preload="none"
          onCanPlay={() => setReady(true)}
        />
      )}

      <div className="cinema-banner-veil" aria-hidden="true" />

      {editorialWave && (
        <svg
          className="ed-hero-arc"
          viewBox="0 0 1440 540"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="cbGoldArc" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#e6b888" stopOpacity="0.58" />
              <stop offset="52%" stopColor="#d46a16" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#e6b888" stopOpacity="0.08" />
            </linearGradient>
          </defs>
          <path
            d="M -20 38 C 360 18, 690 165, 1140 536"
            fill="none"
            stroke="url(#cbGoldArc)"
            strokeWidth="1.4"
          />
        </svg>
      )}

      <div className="cinema-banner-copy">
        <span className="kicker">{kicker}</span>
        <Heading>
          {title}
          {emphasis && (
            <>
              <br />
              <em>{emphasis}</em>
            </>
          )}
        </Heading>
        {subtitle && <p>{subtitle}</p>}
        {ctaLabel && ctaHref && (
          <Link href={ctaHref} className="btn btn-orange">
            {ctaLabel}
          </Link>
        )}
      </div>

      {editorialWave && (
        <svg
          className="ed-hero-wave"
          viewBox="0 0 1440 84"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,18 C260,72 520,2 860,34 C1120,58 1310,68 1440,54 L1440,84 L0,84 Z"
            fill="#fbf8f3"
          />
        </svg>
      )}
    </section>
  );
}
