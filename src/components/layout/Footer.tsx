"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

export default function Footer({ compact = false }: { compact?: boolean }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [loadVideo, setLoadVideo] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  // Charge et lance la vidéo scénographique d'ambiance uniquement quand le footer arrive à l'écran
  useEffect(() => {
    if (compact) return;
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? false;
        if (visible) {
          setLoadVideo(true);
          videoRef.current?.play().catch(() => {});
        } else {
          videoRef.current?.pause();
        }
      },
      { threshold: 0.1, rootMargin: "150px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [compact]);

  return (
    <footer className={`site-footer${compact ? " site-footer-compact" : ""}`}>
      {/* ── 1. SCÈNE IMMERSIVE SUPÉRIEURE (masquée en mode compact sur /contact) ── */}
      {!compact && (
      <div ref={stageRef} className="footer-stage">
        {/* Visuel vidéo grand événement à droite */}
        <div className="footer-stage-media" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/videos/posters/salle-mariage.jpg"
            alt=""
            className="footer-stage-poster"
            loading="lazy"
          />
          {loadVideo && (
            <video
              ref={videoRef}
              src="/videos/salle-mariage.mp4"
              poster="/videos/posters/salle-mariage.jpg"
              muted
              loop
              playsInline
              autoPlay
              preload="none"
              onCanPlay={() => setVideoReady(true)}
              className={`footer-stage-video${videoReady ? " is-ready" : ""}`}
            />
          )}
        </div>

        {/* Voile chocolat sculpté + courbe soyeuse dorée (SVG) */}
        <div className="footer-stage-veil" aria-hidden="true" />
        <svg
          className="footer-stage-arc"
          viewBox="0 0 1440 440"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="goldArcGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#e6b888" stopOpacity="0.65" />
              <stop offset="55%" stopColor="#d46a16" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#e6b888" stopOpacity="0.08" />
            </linearGradient>
          </defs>
          <path
            d="M -20 42 C 360 12, 680 128, 1080 442"
            fill="none"
            stroke="url(#goldArcGrad)"
            strokeWidth="1.5"
          />
          <path
            d="M -20 68 C 340 42, 650 158, 1020 442"
            fill="none"
            stroke="url(#goldArcGrad)"
            strokeWidth="0.8"
            opacity="0.45"
          />
        </svg>

        {/* Contenu éditorial asymétrique à gauche */}
        <div className="footer-stage-inner">
          <div className="footer-stage-copy">
            <span className="kicker">
              L&apos;Œil Org · Grands Événements &amp; Beauté
            </span>
            <h2>
              Chaque instant mérite
              <br />
              d&apos;être <em>exceptionnel.</em>
            </h2>
            <div className="footer-stage-tagline">
              <span className="footer-stage-rule" aria-hidden="true" />
              <span>Événementiel. Scénographie. Beauté.</span>
            </div>
            <div className="footer-stage-actions">
              <Link href="/reservation" className="btn btn-orange">
                Parlons de votre projet &nbsp;›
              </Link>
              <Link href="/realisations" className="btn footer-btn-outline">
                Voir nos films
              </Link>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* ── 2. ZONE NAVIGATION MINIMALISTE SUR CHOCOLAT PROFOND ── */}
      <div className="footer-nav-band">
        {/* Rubans dorés subtils en bas à droite */}
        <svg
          className="footer-ribbon"
          viewBox="0 0 600 280"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="ribbonGold" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#d46a16" stopOpacity="0" />
              <stop offset="50%" stopColor="#e6b888" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#d46a16" stopOpacity="0.12" />
            </linearGradient>
          </defs>
          <path
            d="M 40 270 C 180 180, 340 210, 590 40"
            stroke="url(#ribbonGold)"
            strokeWidth="1.4"
          />
          <path
            d="M 110 278 C 250 198, 410 228, 600 96"
            stroke="url(#ribbonGold)"
            strokeWidth="1"
            opacity="0.65"
          />
        </svg>

        <div className="footer-body">
          {/* Colonne 1 : Marque + Réseaux */}
          <div className="footer-brand-col">
            <Link
              href="/"
              aria-label="Accueil L'Œil Org"
              className="footer-logo-link"
            >
              <Image
                src="/logo-light.png"
                alt="L'Œil Org"
                width={575}
                height={257}
              />
            </Link>
            <p className="footer-brand-desc">
              Maison de beauté et d&apos;ingénierie événementielle à Cotonou.
            </p>
            <div className="footer-socials" aria-label="Réseaux sociaux">
              <a
                href="https://www.tiktok.com/@loeilorg"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok L'Œil Org"
                title="TikTok @loeilorg"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/loeilorg/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram L'Œil Org"
                title="Instagram @loeilorg"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle
                    cx="17.5"
                    cy="6.5"
                    r="1"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/loeilorg/?locale=fr_FR"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook L'Œil Org"
                title="Facebook L'Œil Org"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href="https://wa.me/2290146564301"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp L'Œil Org"
                title="WhatsApp"
              >
                <WhatsAppIcon size={16} />
              </a>
            </div>
          </div>

          {/* Colonne 2 : La Maison */}
          <div className="footer-col">
            <h4>La Maison</h4>
            <Link href="/agence">Notre histoire</Link>
            <Link href="/realisations">Nos réalisations</Link>
            <Link href="/prestations">Nos prestations</Link>
            <Link href="/contact">Nous contacter</Link>
          </div>

          {/* Colonne 3 : Nos Univers */}
          <div className="footer-col">
            <h4>Nos Univers</h4>
            <Link href="/evenementiel">Agence Événementielle</Link>
            <Link href="/beaute">Institut de Beauté</Link>
            <Link href="/prestations/mariages">Mariages &amp; Dots</Link>
            <Link href="/prestations/decoration">Scénographie &amp; Décors</Link>
          </div>

          {/* Colonne 4 : Contact */}
          <div className="footer-col footer-col-contact">
            <h4>Contact</h4>
            <div className="footer-contact-item">
              <svg
                className="footer-ico"
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span>Gbèdjromèdé, à côté d&apos;APSONIC · Cotonou</span>
            </div>

            <div className="footer-contact-item">
              <svg
                className="footer-ico"
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <div>
                <a href="tel:+2290146564301">+229 01 46 56 43 01</a>
                <a href="tel:+2290129261561">+229 01 29 26 15 61</a>
              </div>
            </div>

            <div className="footer-contact-item">
              <svg
                className="footer-ico"
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              <a href="mailto:loeilorg@gmail.com">loeilorg@gmail.com</a>
            </div>
          </div>
        </div>
      </div>

      {/* ── 3. BARRE SIGNATURE FINALE ── */}
      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <span>© 2026 L&apos;ŒIL ORG. Tous droits réservés.</span>
          <div className="footer-legal-meta">
            <span>RCCM : RB/COT/20 A 56810 N</span>
            <span aria-hidden="true">·</span>
            <span>IFU : 0202011289915</span>
            <span aria-hidden="true">·</span>
            <Link href="/mentions-legales">Mentions légales</Link>
            <span aria-hidden="true">·</span>
            <Link href="/confidentialite">Confidentialité</Link>
          </div>
          <span className="footer-signature-line">
            L&apos;unique regard pour la magie de vos événements.
          </span>
        </div>
      </div>

      {/* Bouton WhatsApp flottant */}
      <a
        href="https://wa.me/2290146564301"
        target="_blank"
        rel="noopener noreferrer"
        className="wa-float"
        aria-label="Discuter sur WhatsApp avec L'Œil Org"
        title="Écrire sur WhatsApp"
      >
        <WhatsAppIcon size={26} />
      </a>
    </footer>
  );
}
