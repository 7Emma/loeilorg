"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import "./contact.css";

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Gb%C3%A8djrom%C3%A8d%C3%A9+APSONIC+Cotonou+B%C3%A9nin";

export default function ContactPage() {
  const [waUrl, setWaUrl] = useState<string | null>(null);

  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const subject = values.get("subject") || "Demande de renseignement";
    const text = `Bonjour L'Œil Org, ${values.get("name")} vous contacte au ${values.get("phone")} au sujet de : ${subject}.\n\n${values.get("message")}`;
    const url = `https://wa.me/2290146564301?text=${encodeURIComponent(text)}`;
    setWaUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <>
      <Navbar />
      <main>
        <section className="contact-stage" aria-label="Contactez L'Œil Org">
          {/* Image éditoriale immersive en arrière-plan */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/contact-editorial.jpg"
            alt=""
            aria-hidden="true"
            className="contact-stage-bg"
            fetchPriority="high"
          />
          <div className="contact-stage-veil" aria-hidden="true" />

          <div className="contact-stage-inner">
            {/* ── COLONNE GAUCHE : MESSAGE FORT & COORDONNÉES ESSENTIELLES ── */}
            <div className="contact-editorial-copy">
              <div className="contact-kicker-row">
                <span className="kicker">Contactez-nous</span>
                <span className="contact-kicker-line" aria-hidden="true" />
              </div>

              <h1>
                Faisons naître
                <br />
                quelque chose
                <br />
                d&apos;<em>exceptionnel.</em>
              </h1>

              <p className="contact-editorial-lead">
                Une question, un projet, une réservation&nbsp;? Notre équipe à
                Gbèdjromèdé est à votre écoute.
              </p>

              <div className="contact-inline-meta">
                <div className="contact-meta-item">
                  <svg
                    width="16"
                    height="16"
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

                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-meta-item contact-meta-link"
                  title="Ouvrir l'itinéraire Google Maps (Gbèdjromèdé, APSONIC)"
                >
                  <svg
                    width="16"
                    height="16"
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
                  <span>Gbèdjromèdé, Cotonou ↗</span>
                </a>

                <a
                  href="mailto:loeilorg@gmail.com"
                  className="contact-meta-item contact-meta-link"
                >
                  <svg
                    width="16"
                    height="16"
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
                  <span>loeilorg@gmail.com</span>
                </a>
              </div>

              <a
                href="https://wa.me/2290146564301"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-wa-pill"
              >
                <WhatsAppIcon size={17} />
                <span>Écrire sur WhatsApp</span>
                <span className="contact-wa-arrow" aria-hidden="true">
                  →
                </span>
              </a>
            </div>

            {/* Espace central ouvert laissant respirer le portrait */}
            <div className="contact-stage-spacer" aria-hidden="true" />

            {/* ── COLONNE DROITE : CARTE FORMULAIRE CRÈME COMPACTE & ÉLÉGANTE ── */}
            <form className="contact-glass-card" onSubmit={sendMessage}>
              <div className="contact-card-head">
                <div className="contact-kicker-row contact-kicker-row-dark">
                  <span className="kicker">Restons en contact</span>
                  <span className="contact-kicker-line" aria-hidden="true" />
                </div>
                <h2>Parlons de votre projet</h2>
                <p>
                  Remplissez le formulaire, nous vous répondrons rapidement.
                </p>
              </div>

              <div className="cform-grid">
                <div className="cfield">
                  <label htmlFor="contact-name" className="contact-sr-only">
                    Votre nom et prénom
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    placeholder="Votre nom et prénom *"
                  />
                </div>

                <div className="cfield cfield-icon">
                  <label htmlFor="contact-phone" className="contact-sr-only">
                    Téléphone / WhatsApp
                  </label>
                  <svg
                    className="cfield-ico"
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    required
                    placeholder="Téléphone / WhatsApp *"
                  />
                </div>

                <div className="cfield cfield-icon cfield-full">
                  <label htmlFor="contact-subject" className="contact-sr-only">
                    Sélectionnez une prestation
                  </label>
                  <svg
                    className="cfield-ico"
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="3" width="7" height="7" rx="1.5" />
                    <rect x="14" y="3" width="7" height="7" rx="1.5" />
                    <rect x="3" y="14" width="7" height="7" rx="1.5" />
                    <rect x="14" y="14" width="7" height="7" rx="1.5" />
                  </svg>
                  <select id="contact-subject" name="subject" defaultValue="">
                    <option value="" disabled>
                      Sélectionnez une prestation
                    </option>
                    <option value="Institut de Beauté (Maquillage, Onglerie, Soin)">
                      Institut de Beauté (Maquillage, Onglerie, Soin)
                    </option>
                    <option value="Forfait Mariée & Cortège">
                      Forfait Mariée &amp; Cortège
                    </option>
                    <option value="Organisation de Mariage ou Dot traditionnelle">
                      Organisation de Mariage ou Dot traditionnelle
                    </option>
                    <option value="Décoration, Scénographie ou Événement Corporate">
                      Décoration, Scénographie ou Événement Corporate
                    </option>
                    <option value="Devenir partenaire ou prestataire">
                      Devenir partenaire ou prestataire
                    </option>
                    <option value="Autre renseignement">
                      Autre renseignement
                    </option>
                  </select>
                </div>

                <div className="cfield cfield-icon cfield-textarea cfield-full">
                  <label htmlFor="contact-message" className="contact-sr-only">
                    Votre message
                  </label>
                  <svg
                    className="cfield-ico cfield-ico-top"
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 20h9" />
                    <path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z" />
                  </svg>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    placeholder="Votre message *"
                  />
                </div>
              </div>

              <label className="cform-consent">
                <input type="checkbox" name="consent" required />
                <span>
                  J&apos;accepte d&apos;être contacté(e) par L&apos;Œil Org
                </span>
              </label>

              <button type="submit" className="contact-submit-pill">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m22 2-7 20-4-9-9-4Z" />
                  <path d="M22 2 11 13" />
                </svg>
                <span>Envoyer le message</span>
              </button>

              {waUrl && (
                <div className="form-feedback cform-feedback" role="status">
                  Votre message est prêt sur WhatsApp. S&apos;il ne s&apos;est
                  pas ouvert automatiquement,{" "}
                  <a href={waUrl} target="_blank" rel="noopener noreferrer">
                    ouvrir la discussion ↗
                  </a>
                  .
                </div>
              )}
            </form>
          </div>

          {/* Onde crème douce terminant la scène sombre Contact */}
          <svg
            className="contact-stage-wave"
            viewBox="0 0 1440 76"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0,18 C300,72 580,6 920,38 C1160,60 1330,66 1440,48 L1440,76 L0,76 Z"
              fill="#fbf8f3"
            />
          </svg>
        </section>

        {/* ── BANDE DE RESPIRATION CRÈME (CADENCE SOMBRE → CRÈME → SOMBRE) ── */}
        <section
          className="contact-breath"
          aria-label="Coordonnées et accès directs"
        >
          <div className="contact-breath-inner">
            <div className="contact-breath-kicker">
              <span aria-hidden="true" />
              <span className="kicker">Contactez-nous</span>
              <span aria-hidden="true" />
            </div>

            <h2>
              Restons en <em>contact</em>
            </h2>
            <p className="contact-breath-lead">
              Passez nous voir à Gbèdjromèdé ou joignez directement notre équipe
              du mardi au samedi de 10h00 à 21h00, et le dimanche de 13h00 à
              21h00 (événements 7j/7).
            </p>

            <div className="contact-cards-3">
              <div className="contact-info-pill">
                <span className="contact-info-ico" aria-hidden="true">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                <div className="contact-info-phones">
                  <a href="tel:+2290146564301" className="contact-phone-primary">
                    +229 01 46 56 43 01
                  </a>
                  <a href="tel:+2290129261561" className="contact-phone-secondary">
                    +229 01 29 26 15 61
                  </a>
                </div>
              </div>

              <a href="mailto:loeilorg@gmail.com" className="contact-info-pill">
                <span className="contact-info-ico" aria-hidden="true">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </span>
                <div>
                  <strong>loeilorg@gmail.com</strong>
                  <span>Écrivez-nous · Réponse rapide</span>
                </div>
              </a>

              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-info-pill"
              >
                <span className="contact-info-ico" aria-hidden="true">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <div>
                  <strong>Gbèdjromèdé, Cotonou</strong>
                  <span>À côté d&apos;APSONIC · Itinéraire ↗</span>
                </div>
              </a>
            </div>

            <div className="contact-breath-cta">
              <Link href="/reservation" className="btn btn-orange">
                Prendre rendez-vous →
              </Link>
            </div>
          </div>

          {/* Pont signature : vague dorée + médaillon œil centré vers le Footer chocolat */}
          <div className="contact-footer-bridge" aria-hidden="true">
            <svg
              className="contact-bridge-wave"
              viewBox="0 0 1440 86"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient
                  id="contactBridgeGold"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#e6b888" stopOpacity="0.18" />
                  <stop offset="50%" stopColor="#d46a16" stopOpacity="0.72" />
                  <stop offset="100%" stopColor="#e6b888" stopOpacity="0.18" />
                </linearGradient>
              </defs>
              <path
                d="M0,18 Q360,72 720,42 T1440,22 L1440,86 L0,86 Z"
                fill="#1b0e08"
              />
              <path
                d="M0,18 Q360,72 720,42 T1440,22"
                fill="none"
                stroke="url(#contactBridgeGold)"
                strokeWidth="2"
              />
            </svg>

            <span className="contact-bridge-medallion">
              <svg
                width="28"
                height="28"
                viewBox="0 0 36 36"
                fill="none"
                stroke="#2e180d"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path
                  d="M6 15.5C9.5 10.2 14.2 8 19.5 9.2"
                  stroke="#d46a16"
                  strokeWidth="2.2"
                />
                <path d="M4.5 19.5C8 14 13 11.5 18 11.5S28 14 31.5 19.5C28 24.5 23 27 18 27S8 24.5 4.5 19.5Z" />
                <circle
                  cx="18"
                  cy="19.2"
                  r="4.3"
                  fill="#2e180d"
                  stroke="none"
                />
                <circle
                  cx="19.4"
                  cy="17.8"
                  r="1.2"
                  fill="#fbf8f3"
                  stroke="none"
                />
                <path
                  d="M11.5 26.8C15 28.5 20.5 28.5 24.5 26.4"
                  stroke="#d46a16"
                  strokeWidth="2"
                />
              </svg>
            </span>
          </div>
        </section>
      </main>
      <Footer compact />
    </>
  );
}
