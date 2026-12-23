"use client";

import { FormEvent, useState, useSyncExternalStore } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import EditorialHero from "@/components/ui/EditorialHero";
import FooterBridge from "@/components/ui/FooterBridge";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { services } from "@/data/services";
import "./reservation.css";

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Gb%C3%A8djrom%C3%A8d%C3%A9+APSONIC+Cotonou+B%C3%A9nin";

const subscribeClient = () => () => {};
const getClientSearch = () => window.location.search;
const getServerEmpty = () => "";
let cachedToday: string | null = null;
const getClientToday = () => {
  if (!cachedToday) {
    cachedToday = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Africa/Porto-Novo",
    }).format(new Date());
  }
  return cachedToday;
};

function ReservationForm() {
  const rawSearch = useSyncExternalStore(
    subscribeClient,
    getClientSearch,
    getServerEmpty
  );
  const today = useSyncExternalStore(
    subscribeClient,
    getClientToday,
    getServerEmpty
  );
  const searchParams = new URLSearchParams(rawSearch);
  const paramService = searchParams.get("service") ?? "";
  const paramUnivers = searchParams.get("univers") ?? "";

  const matchedService = services.find(
    (s) =>
      s.slug === paramService ||
      s.name.toLowerCase() === paramService.toLowerCase()
  );

  const urlUnivers: "beaute" | "evenementiel" =
    paramUnivers === "beaute" || paramUnivers === "evenementiel"
      ? paramUnivers
      : (matchedService?.category ?? "beaute");

  const [universOverride, setUniversOverride] = useState<
    "beaute" | "evenementiel" | null
  >(null);
  const [serviceOverride, setServiceOverride] = useState<string | null>(null);
  const [waUrl, setWaUrl] = useState<string | null>(null);

  const univers = universOverride ?? urlUnivers;
  const selectedService = serviceOverride ?? (matchedService?.name ?? "");

  const isEvent = univers === "evenementiel";
  const filtered = services.filter((service) => service.category === univers);
  const activeServiceObj = filtered.find((s) => s.name === selectedService);

  function switchUnivers(next: "beaute" | "evenementiel") {
    setUniversOverride(next);
    if (
      selectedService &&
      !services.some(
        (s) => s.category === next && s.name === selectedService
      )
    ) {
      setServiceOverride("");
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const lines = [
      "Bonjour L'Œil Org, je souhaite prendre rendez-vous.",
      `Pôle : ${isEvent ? "Agence événementielle (Consultation & Devis)" : "Institut de beauté (Soin / Mise en beauté)"}`,
      `Prestation : ${data.get("service")}`,
      `Nom : ${data.get("name")}`,
      `Téléphone : ${data.get("phone")}`,
      `Date souhaitée : ${data.get("date")}`,
      `Créneau : ${data.get("slot") || "Non précisé"}`,
      `Modalité : ${data.get("mode") || "À l'institut (Gbèdjromèdé)"}`,
    ];

    if (isEvent) {
      if (data.get("eventDate"))
        lines.push(`Date de l'événement : ${data.get("eventDate")}`);
      if (data.get("guests"))
        lines.push(`Nombre d'invités estimé : ${data.get("guests")}`);
      if (data.get("budget"))
        lines.push(`Budget estimatif : ${data.get("budget")}`);
    }

    lines.push(`Précisions : ${data.get("message") || "Aucune"}`);

    const url = `https://wa.me/2290146564301?text=${encodeURIComponent(lines.join("\n"))}`;
    setWaUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <section className="rdv-section" aria-label="Formulaire de rendez-vous et devis">
      <div className="rdv-grid">
        {/* ── COLONNE GAUCHE : CONCIERGERIE L'ŒIL ORG ── */}
        <aside className="rdv-aside">
          <span className="kicker">Conciergerie · L&apos;Œil Org</span>
          <h2>
            Votre rendez-vous
            <br />
            en <em>3 étapes</em>
          </h2>

          <div className="rdv-steps">
            <div className="rdv-step">
              <span className="rdv-step-num">01</span>
              <div>
                <strong>Choisissez votre univers</strong>
                <p>
                  Un soin beauté en cabine ou une séance conseil &amp; devis
                  pour votre mariage, dot ou réception.
                </p>
              </div>
            </div>
            <div className="rdv-step">
              <span className="rdv-step-num">02</span>
              <div>
                <strong>Précisez vos disponibilités</strong>
                <p>
                  Sélectionnez votre date, votre créneau préféré et le lieu
                  (au siège de Gbèdjromèdé ou en déplacement).
                </p>
              </div>
            </div>
            <div className="rdv-step">
              <span className="rdv-step-num">03</span>
              <div>
                <strong>Confirmation rapide sur WhatsApp</strong>
                <p>
                  Votre récapitulatif complet s&apos;ouvre directement sur notre
                  WhatsApp officiel pour valider votre créneau.
                </p>
              </div>
            </div>
          </div>

          <hr className="rdv-aside-divider" />

          <div className="rdv-aside-meta">
            <div className="rdv-meta-row">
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
              <div>
                <strong>Notre maison</strong>
                <span>
                  Gbèdjromèdé, à côté d&apos;APSONIC — Cotonou
                </span>
                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">
                  Ouvrir sur Google Maps ↗
                </a>
              </div>
            </div>

            <div className="rdv-meta-row">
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
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              <div>
                <strong>Horaires</strong>
                <span>
                  Mar – Sam : 10h00 – 21h00 · Dim : 13h00 – 21h00 (Événements
                  7j/7)
                </span>
              </div>
            </div>

            <div className="rdv-meta-row">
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
                <strong>Lignes directes</strong>
                <a href="tel:+2290146564301">+229 01 46 56 43 01</a>
                <a href="tel:+2290129261561">+229 01 29 26 15 61</a>
              </div>
            </div>
          </div>

          <div className="rdv-trust-badge">
            <span className="rdv-trust-dot" aria-hidden="true" />
            <span>Équipe disponible · Réponse rapide sans engagement</span>
          </div>
        </aside>

        {/* ── COLONNE DROITE : FORMULAIRE GUIDÉ LUXE ── */}
        <form className="rdv-card" onSubmit={submit}>
          {/* Bloc 1 : Choix visuel de l'univers */}
          <div className="rdv-block">
            <div className="rdv-block-title">
              <span className="rdv-block-step">01.</span>
              <h3>Quel univers vous concerne&nbsp;?</h3>
            </div>

            <div className="rdv-mode-switch" role="radiogroup" aria-label="Type de rendez-vous">
              <button
                type="button"
                role="radio"
                aria-checked={!isEvent}
                className={`rdv-mode-btn${!isEvent ? " is-active" : ""}`}
                onClick={() => switchUnivers("beaute")}
              >
                <span className="rdv-mode-ico" aria-hidden="true">
                  <svg
                    width="19"
                    height="19"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 5c2 2.8 2.6 5.4 2.6 7.8a2.6 2.6 0 0 1-5.2 0C9.4 10.4 10 7.8 12 5z" />
                    <path d="M9.4 13.2C7 12.6 5.3 11 4.5 8.6c2.4.4 4.2 1.6 5.2 3.5" />
                    <path d="M14.6 13.2c2.4-.6 4.1-2.2 4.9-4.6-2.4.4-4.2 1.6-5.2 3.5" />
                    <path d="M5 18.5c2.2.8 4.6 1.2 7 1.2s4.8-.4 7-1.2" />
                  </svg>
                </span>
                <span className="rdv-mode-text">
                  <strong>Institut de Beauté</strong>
                  <span>Maquillage, mariée, onglerie &amp; soins</span>
                </span>
                <span className="rdv-mode-check" aria-hidden="true">
                  ✓
                </span>
              </button>

              <button
                type="button"
                role="radio"
                aria-checked={isEvent}
                className={`rdv-mode-btn${isEvent ? " is-active" : ""}`}
                onClick={() => switchUnivers("evenementiel")}
              >
                <span className="rdv-mode-ico" aria-hidden="true">
                  <svg
                    width="19"
                    height="19"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="9.2" cy="14" r="4.8" />
                    <circle cx="14.8" cy="14" r="4.8" />
                    <path d="M10 5h4l1 2-3 2.2L9 7l1-2z" />
                  </svg>
                </span>
                <span className="rdv-mode-text">
                  <strong>Agence Événementielle</strong>
                  <span>Mariage, dot, décor &amp; devis projet</span>
                </span>
                <span className="rdv-mode-check" aria-hidden="true">
                  ✓
                </span>
              </button>
            </div>
          </div>

          {/* Bloc 2 : Prestation & créneau */}
          <div className="rdv-block">
            <div className="rdv-block-title">
              <span className="rdv-block-step">02.</span>
              <h3>Votre prestation &amp; créneau</h3>
            </div>

            {activeServiceObj && (
              <div className="rdv-selected-preview">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activeServiceObj.image}
                  alt={activeServiceObj.name}
                />
                <div>
                  <strong>{activeServiceObj.name}</strong>
                  <span>{activeServiceObj.meta}</span>
                </div>
              </div>
            )}

            <div className="rdv-fields">
              <label className="rdv-field full">
                Prestation souhaitée *
                <select
                  name="service"
                  value={selectedService}
                  onChange={(e) => setServiceOverride(e.target.value)}
                  required
                >
                  <option value="">Sélectionner une prestation</option>
                  {filtered.map((service) => (
                    <option key={service.slug} value={service.name}>
                      {service.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="rdv-field">
                {isEvent ? "Date du rendez-vous conseil *" : "Date souhaitée *"}
                <input name="date" type="date" min={today || undefined} required />
              </label>

              <label className="rdv-field">
                Créneau horaire préféré *
                <select name="slot" required>
                  <option value="Matin (10h00 – 13h00)">
                    Matin (10h00 – 13h00)
                  </option>
                  <option value="Après-midi (13h00 – 17h00)">
                    Après-midi (13h00 – 17h00)
                  </option>
                  <option value="Fin de journée (17h00 – 21h00)">
                    Fin de journée (17h00 – 21h00)
                  </option>
                </select>
              </label>

              <label className="rdv-field full">
                {isEvent
                  ? "Modalité du rendez-vous conseil"
                  : "Lieu de la prestation"}
                <select name="mode">
                  {isEvent ? (
                    <>
                      <option value="Au siège L'Œil Org (Gbèdjromèdé)">
                        Au siège L&apos;Œil Org (Gbèdjromèdé)
                      </option>
                      <option value="Par appel téléphonique / WhatsApp">
                        Par appel téléphonique / WhatsApp
                      </option>
                      <option value="Visite sur le lieu de l'événement">
                        Visite sur le lieu de l&apos;événement
                      </option>
                    </>
                  ) : (
                    <>
                      <option value="À l'institut L'Œil Org (Gbèdjromèdé)">
                        À l&apos;institut L&apos;Œil Org (Gbèdjromèdé)
                      </option>
                      <option value="À domicile / Sur le lieu de la cérémonie">
                        À domicile / Sur le lieu de la cérémonie
                      </option>
                    </>
                  )}
                </select>
              </label>
            </div>

            {isEvent && (
              <div className="rdv-event-box">
                <span className="rdv-event-box-title">
                  Détails de votre événement (facultatif)
                </span>
                <div className="rdv-fields">
                  <label className="rdv-field">
                    Date prévue de l&apos;événement
                    <input name="eventDate" type="date" min={today || undefined} />
                  </label>

                  <label className="rdv-field">
                    Nombre d&apos;invités estimé
                    <input
                      name="guests"
                      type="number"
                      min="1"
                      placeholder="Ex. 200"
                    />
                  </label>

                  <label className="rdv-field full">
                    Budget estimatif
                    <select name="budget">
                      <option value="">Sélectionner une tranche (facultatif)</option>
                      <option>Moins de 500 000 FCFA</option>
                      <option>500 000 – 1 500 000 FCFA</option>
                      <option>1 500 000 – 5 000 000 FCFA</option>
                      <option>Plus de 5 000 000 FCFA</option>
                    </select>
                  </label>
                </div>
              </div>
            )}
          </div>

          {/* Bloc 3 : Coordonnées & précisions */}
          <div className="rdv-block">
            <div className="rdv-block-title">
              <span className="rdv-block-step">03.</span>
              <h3>Vos coordonnées</h3>
            </div>

            <div className="rdv-fields">
              <label className="rdv-field">
                Nom complet *
                <input
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Votre nom et prénom"
                  required
                />
              </label>

              <label className="rdv-field">
                Téléphone / WhatsApp *
                <input
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="+229..."
                  required
                />
              </label>

              <label className="rdv-field full">
                Vos envies ou précisions
                <textarea
                  name="message"
                  placeholder={
                    isEvent
                      ? "Parlez-nous de votre événement (lieu envisagé, ambiance, traditions, attentes)..."
                      : "Précisez vos souhaits (style de maquillage, teinte, occasion particulière)..."
                  }
                />
              </label>
            </div>
          </div>

          <div className="rdv-submit-wrap">
            <button className="rdv-submit-btn" type="submit">
              <WhatsAppIcon size={19} />
              <span>
                {isEvent
                  ? "Demander mon rendez-vous & devis sur WhatsApp"
                  : "Confirmer mon rendez-vous beauté sur WhatsApp"}
              </span>
            </button>
            <p className="rdv-submit-note">
              Votre demande est pré-remplie sur WhatsApp — vous pouvez la relire
              avant d&apos;envoyer.
            </p>

            {waUrl && (
              <div className="form-feedback" role="status">
                Votre demande est prête sur WhatsApp. Si la fenêtre ne
                s&apos;est pas ouverte automatiquement,{" "}
                <a href={waUrl} target="_blank" rel="noopener noreferrer">
                  cliquez ici pour ouvrir WhatsApp ↗
                </a>
                .
              </div>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}

export default function ReservationPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero sculpté aligné avec la signature visuelle du site */}
        <EditorialHero
          kicker="Rendez-vous & Devis · Cotonou"
          title="Prendre"
          emphasis="rendez-vous"
          emphasisInline
          italicLead="Institut de Beauté & Agence Événementielle sur mesure."
          description="Réservez votre créneau beauté à Gbèdjromèdé ou planifiez une rencontre conseil pour imaginer votre mariage, dot ou réception."
          image="/images/services/mariages.jpg"
          imageAlt="Préparation de mariage et rendez-vous conseil L'Œil Org"
          imagePosition="center 30%"
          ariaLabel="Prendre rendez-vous"
        />

        <ReservationForm />
        <FooterBridge />
      </main>
      <Footer compact />
    </>
  );
}
