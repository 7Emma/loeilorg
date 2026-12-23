import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CinemaBanner from "@/components/ui/CinemaBanner";
import HoverVideoCard from "@/components/ui/HoverVideoCard";
import Reveal from "@/components/ui/Reveal";
import { services } from "@/data/services";
import { getVideo } from "@/data/videos";

export const metadata: Metadata = {
  title: "Agence Événementielle",
  description:
    "Organisation de mariages, dots traditionnelles, scénographie, booking d'artistes, pré-wedding et réceptions à Cotonou.",
};

export default function EventsPage() {
  const events = services.filter(
    (service) => service.category === "evenementiel",
  );
  const gridEvents = events.slice(1); // 6 expertises en grille 3×2

  const vDrone = getVideo("reception-drone")!;
  const vSalle = getVideo("salle-mariage")!;
  const vTrone = getVideo("trone-floral")!;
  const vTable = getVideo("art-de-la-table")!;
  const vSinguila = getVideo("singuila-gala")!;
  const vSessime = getVideo("sessime-live")!;
  const vShow = getVideo("show-live-scene")!;
  const vDot = getVideo("dot-entree-royale")!;
  const vEmotion = getVideo("essayage-robe-emotion")!;

  return (
    <>
      <Navbar />
      <main>
        {/* 1. Ouverture Cinéma grand format (Vue drone d'une réception + onde dorée) */}
        <CinemaBanner
          src={vDrone.src}
          poster={vDrone.poster}
          kicker="L'Agence Événementielle · Cotonou"
          title="Des événements"
          emphasis="inoubliables."
          subtitle="Plans larges, scénographies monumentales, cérémonies de dot royales et coordination intégrale au Bénin."
          ctaLabel="Parler de votre projet ↗"
          ctaHref="/reservation?univers=evenementiel"
          editorialWave
          as="h1"
        />

        {/* 2. Chapitre Scénographie (Asymétrique : grande vidéo + 2 verticales) */}
        <section className="content-section">
          <Reveal>
            <div className="section-heading-split">
              <div>
                <span className="kicker">
                  Chapitre 01 · Scénographie &amp; Architecture
                </span>
                <h2>
                  Transformer chaque espace
                  <br />
                  <em>en décor d&apos;exception.</em>
                </h2>
              </div>
              <p>
                Drapés aériens, trônes floraux, lustres et art de la table :
                nous concevons des lieux qui marquent les esprits dès le premier
                pas. Lancez une séquence pour la voir s&apos;animer en grand
                format.
              </p>
            </div>

            <div className="editorial-mosaic">
              <HoverVideoCard
                video={vSalle}
                aspect="wide"
                className="editorial-mosaic-main"
              />
              <HoverVideoCard video={vTrone} aspect="portrait" />
              <HoverVideoCard video={vTable} aspect="portrait" />
            </div>
          </Reveal>
        </section>

        {/* 3. Chapitre Sombre Cinéma : Artistes Invités & Shows Live */}
        <section className="cinema-stage-section">
          <Reveal>
            <div className="cinema-stage-inner">
              <div className="gallery-heading">
                <div className="gallery-heading-rule">
                  <span aria-hidden="true" />
                  <span className="kicker" style={{ color: "var(--gold)" }}>
                    Chapitre 02 · Artistes &amp; Shows Live
                  </span>
                  <span aria-hidden="true" />
                </div>
                <h2 style={{ color: "#fff" }}>
                  Des scènes habitées par
                  <br />
                  <em>les plus grandes voix.</em>
                </h2>
                <p style={{ color: "rgba(255,255,255,0.75)" }}>
                  De Singuila (Docteur Love) à Sessimè et Nikanor, L&apos;Œil
                  Org orchestre le booking artistique, la régie son et les temps
                  forts musicaux de vos réceptions.
                </p>
              </div>

              <div className="cinema-stage-grid">
                <HoverVideoCard video={vSinguila} aspect="portrait" />
                <HoverVideoCard video={vSessime} aspect="portrait" />
                <HoverVideoCard video={vShow} aspect="portrait" />
              </div>
            </div>
          </Reveal>
        </section>

        {/* 4. Chapitre Émotion & Traditions (Texte + Duo Vidéo intégré) */}
        <section className="content-section">
          <Reveal>
            <div
              className="hq-videos"
              style={{ marginTop: 0, borderTop: 0, paddingTop: 0 }}
            >
              <div className="hq-videos-copy">
                <span className="kicker">
                  Chapitre 03 · Mariages &amp; Dots Royales
                </span>
                <h2>
                  Honorer vos traditions,
                  <br />
                  <em>vivre chaque émotion.</em>
                </h2>
                <p>
                  De l&apos;essayage de la robe de mariée jusqu&apos;à
                  l&apos;entrée royale de votre cérémonie de dot, notre présence
                  reste discrète, attentive et chaleureuse.
                </p>
                <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                  <Link
                    href="/prestations/mariages"
                    className="btn btn-dark btn-sm"
                  >
                    Mariages clé en main →
                  </Link>
                  <Link
                    href="/prestations/dots"
                    className="btn btn-outline btn-sm"
                  >
                    Découvrir la Dot royale
                  </Link>
                </div>
              </div>
              <div className="editorial-duo">
                <HoverVideoCard video={vEmotion} aspect="portrait" />
                <HoverVideoCard video={vDot} aspect="portrait" />
              </div>
            </div>
          </Reveal>
        </section>

        {/* 5. Grille 3×2 des 6 expertises événementielles */}
        <section className="content-section" style={{ paddingTop: 0 }}>
          <Reveal>
            <div className="gallery-heading">
              <div className="gallery-heading-rule">
                <span aria-hidden="true" />
                <span className="kicker">Nos expertises</span>
                <span aria-hidden="true" />
              </div>
              <h2>
                Chaque célébration
                <br />a son univers
              </h2>
            </div>

            <div className="service-grid">
              {gridEvents.map((service) => (
                <article className="service-card" key={service.slug}>
                  <Link
                    href={`/prestations/${service.slug}`}
                    className="service-card-media"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={service.image}
                      alt={service.name}
                      loading="lazy"
                    />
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
          </Reveal>
        </section>

        {/* 6. Approche + CTA */}
        <section className="home-approach">
          <div className="approach-inner">
            <div className="approach-heading">
              <span className="kicker">Notre accompagnement</span>
              <h2>Une organisation sereine, étape par étape.</h2>
            </div>
            <div className="approach-steps">
              <article className="approach-step">
                <div className="approach-step-num">01</div>
                <h3>Écoute &amp; Cadrage</h3>
                <p>
                  Définition de l&apos;ambiance, du lieu, du nombre
                  d&apos;invités et de votre budget.
                </p>
              </article>
              <article className="approach-step">
                <div className="approach-step-num">02</div>
                <h3>Direction Artistique</h3>
                <p>
                  Conception scénographique, art floral, lumière, booking
                  d&apos;artistes et coordination prestataires.
                </p>
              </article>
              <article className="approach-step">
                <div className="approach-step-num">03</div>
                <h3>Coordination Jour J</h3>
                <p>
                  Installation complète, accueil des familles et régie discrète
                  pour savourer chaque instant.
                </p>
              </article>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
