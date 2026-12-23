"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import EditorialHero from "@/components/ui/EditorialHero";
import { services } from "@/data/services";

export default function ServicesPage() {
  const [filter, setFilter] = useState<"all" | "beaute" | "evenementiel">("all");

  const beauty = services.filter((s) => s.category === "beaute");
  const events = services.filter((s) => s.category === "evenementiel");
  const flagshipEvent = events[0]; // Mariages
  const otherEvents = events.slice(1); // 6 expertises -> grille 3×2 sans trou

  return (
    <>
      <Navbar />
      <main>
        {/* Hero sculpté avec courbe dorée et onde crème */}
        <EditorialHero
          kicker="Catalogue · Cotonou"
          title="Nos"
          emphasis="prestations"
          emphasisInline
          description="Beauté, célébrations, scénographies et accompagnement sur mesure par la Maison L'Œil Org."
          image="/images/services/decoration.jpg"
          imageAlt="Prestations beauté et événementiel L'Œil Org"
          imagePosition="center 35%"
          ariaLabel="Nos prestations"
        />

        <section className="content-section">
          {/* Barre de filtre élégante */}
          <div className="catalog-tabs" role="group" aria-label="Filtrer par univers">
            <button
              type="button"
              aria-pressed={filter === "all"}
              className={`catalog-tab${filter === "all" ? " active" : ""}`}
              onClick={() => setFilter("all")}
            >
              Tous les univers (12)
            </button>
            <button
              type="button"
              aria-pressed={filter === "beaute"}
              className={`catalog-tab${filter === "beaute" ? " active" : ""}`}
              onClick={() => setFilter("beaute")}
            >
              Institut de Beauté (5)
            </button>
            <button
              type="button"
              aria-pressed={filter === "evenementiel"}
              className={`catalog-tab${filter === "evenementiel" ? " active" : ""}`}
              onClick={() => setFilter("evenementiel")}
            >
              Agence Événementielle (7)
            </button>
          </div>

          {/* ── PÔLE 1 : INSTITUT DE BEAUTÉ (2 grandes cartes + 3 cartes = 5 sans aucun trou) ── */}
          {(filter === "all" || filter === "beaute") && (
            <div className="catalog-block">
              <div className="gallery-heading">
                <div className="gallery-heading-rule">
                  <span aria-hidden="true" />
                  <span className="kicker">Institut de Beauté</span>
                  <span aria-hidden="true" />
                </div>
                <h2>
                  Soins &amp; mise <em>en beauté</em>
                </h2>
                <p>
                  Maquillage, mariées, onglerie, coiffure et soins du visage et
                  du corps réalisés à notre institut de Gbèdjromèdé ou sur le
                  lieu de votre cérémonie.
                </p>
              </div>

              {/* Ligne 1 : 2 cartes larges (Maquillage & Maquillage de mariée) */}
              <div className="service-grid service-grid-2" style={{ marginBottom: 28 }}>
                {beauty.slice(0, 2).map((service) => (
                  <article className="service-card" key={service.slug}>
                    <Link
                      href={`/prestations/${service.slug}`}
                      className="service-card-media service-card-media-lg"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={service.image} alt={service.name} loading="lazy" />
                    </Link>
                    <div className="card-copy">
                      <span className="kicker">{service.badge}</span>
                      <h3>
                        <Link href={`/prestations/${service.slug}`}>
                          {service.name}
                        </Link>
                      </h3>
                      <p>{service.description}</p>
                      <Link
                        className="text-link"
                        href={`/prestations/${service.slug}`}
                      >
                        Découvrir la prestation →
                      </Link>
                    </div>
                  </article>
                ))}
              </div>

              {/* Ligne 2 : 3 cartes (Manucure, Pédicure, Soins de beauté) */}
              <div className="service-grid">
                {beauty.slice(2).map((service) => (
                  <article className="service-card" key={service.slug}>
                    <Link
                      href={`/prestations/${service.slug}`}
                      className="service-card-media"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={service.image} alt={service.name} loading="lazy" />
                    </Link>
                    <div className="card-copy">
                      <span className="kicker">{service.badge}</span>
                      <h3>
                        <Link href={`/prestations/${service.slug}`}>
                          {service.name}
                        </Link>
                      </h3>
                      <p>{service.description}</p>
                      <Link
                        className="text-link"
                        href={`/prestations/${service.slug}`}
                      >
                        Découvrir la prestation →
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* ── PÔLE 2 : AGENCE ÉVÉNEMENTIELLE (1 bloc Signature + grille 3×2 = 7 sans aucun trou) ── */}
          {(filter === "all" || filter === "evenementiel") && (
            <div className="catalog-block">
              <div className="gallery-heading">
                <div className="gallery-heading-rule">
                  <span aria-hidden="true" />
                  <span className="kicker">Agence Événementielle</span>
                  <span aria-hidden="true" />
                </div>
                <h2>
                  Organisation &amp; <em>scénographie</em>
                </h2>
                <p>
                  Mariages, dots traditionnelles, réceptions privées et décors
                  d&apos;exception orchestrés de A à Z.
                </p>
              </div>

              {/* Prestation phare Mariages en mise en scène Signature */}
              {flagshipEvent && (
                <div
                  className="home-signature"
                  style={{ padding: "12px 0 64px" }}
                >
                  <div className="signature-photo">
                    <div className="signature-photo-frame" aria-hidden="true" />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={flagshipEvent.image} alt={flagshipEvent.name} />
                    <span className="signature-photo-label">
                      L&apos;Œil Org · {flagshipEvent.badge}
                    </span>
                  </div>
                  <div className="signature-copy">
                    <span className="kicker">{flagshipEvent.badge}</span>
                    <h2>
                      {flagshipEvent.name} &amp; grandes<br />
                      <em>célébrations clé en main.</em>
                    </h2>
                    <p>{flagshipEvent.longDescription}</p>
                    <div
                      style={{
                        display: "flex",
                        gap: 18,
                        alignItems: "center",
                        flexWrap: "wrap",
                      }}
                    >
                      <Link
                        href={`/prestations/${flagshipEvent.slug}`}
                        className="btn btn-dark"
                      >
                        Découvrir la prestation &nbsp;→
                      </Link>
                      <Link
                        href={`/reservation?service=${flagshipEvent.slug}&univers=evenementiel`}
                        className="text-link"
                      >
                        Prendre rendez-vous ↗
                      </Link>
                    </div>
                  </div>
                </div>
              )}

              {/* Grille 3×2 pour les 6 autres expertises */}
              <div className="service-grid">
                {otherEvents.map((service) => (
                  <article className="service-card" key={service.slug}>
                    <Link
                      href={`/prestations/${service.slug}`}
                      className="service-card-media"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={service.image} alt={service.name} loading="lazy" />
                    </Link>
                    <div className="card-copy">
                      <span className="kicker">{service.badge}</span>
                      <h3>
                        <Link href={`/prestations/${service.slug}`}>
                          {service.name}
                        </Link>
                      </h3>
                      <p>{service.description}</p>
                      <Link
                        className="text-link"
                        href={`/prestations/${service.slug}`}
                      >
                        Découvrir la prestation →
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
