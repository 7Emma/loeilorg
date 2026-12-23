import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CinemaBanner from "@/components/ui/CinemaBanner";
import HoverVideoCard from "@/components/ui/HoverVideoCard";
import PartnersSection from "@/components/ui/PartnersSection";
import Reveal from "@/components/ui/Reveal";
import { getVideo, videos } from "@/data/videos";

export default function Home() {
  const vSalle = getVideo("salle-mariage")!;
  const vEmotion = getVideo("essayage-robe-emotion")!;
  const vSinguila = getVideo("singuila-arrivee")!;
  const vDot = getVideo("dot-entree-royale")!;

  return (
    <>
      <Navbar />
      <main>
        {/* ── 1. HERO PHOTO FIXE (ÉDITORIAL) ────────────────────── */}
        <section className="home-hero" aria-label="Bannière principale">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="home-hero-img"
            src="/images/hero-mariage.jpg"
            alt="Couple de mariés L'Œil Org dans une salle de réception féerique"
            fetchPriority="high"
          />
          <div className="home-hero-copy">
            <span className="kicker">Beauté &amp; Événementiel · Cotonou</span>
            <h1>
              Sublimez<br />
              votre beauté.<br />
              <em>
                Célébrez vos<br />
                plus beaux instants.
              </em>
            </h1>
            <p>
              Make-up, pédicure, manucure, soins, mariages, dots et célébrations
              d&apos;exception à Cotonou.
            </p>
            <div className="home-hero-actions">
              <Link href="/reservation" className="btn btn-orange">
                Prendre rendez-vous
              </Link>
              <Link
                href="/prestations"
                className="btn btn-outline"
                style={{ borderColor: "rgba(255,255,255,0.5)", color: "#fff" }}
              >
                Découvrir nos univers &nbsp;›
              </Link>
            </div>
          </div>
          <div className="home-hero-scroll" aria-hidden="true">
            Découvrir
          </div>
        </section>

        {/* ── 2. NOS DEUX UNIVERS (VRAIES PHOTOS) ───────────────── */}
        <section className="home-univers" aria-label="Nos univers">
          <article className="univers-card">
            <div className="univers-card-img">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/realisations/mariee-traditionnelle.jpg"
                alt="Institut de beauté L'Œil Org"
                style={{ objectPosition: "center 20%" }}
              />
            </div>
            <div className="univers-card-body">
              <div className="univers-card-icon" aria-hidden="true">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </div>
              <h2>
                L&apos;Institut<br />de Beauté
              </h2>
              <p>
                Soins visage &amp; corps, onglerie, coiffure et mise en beauté à
                Gbèdjromèdé.
              </p>
              <Link href="/beaute" className="text-link">
                Découvrir nos soins →
              </Link>
            </div>
          </article>

          <article className="univers-card">
            <div className="univers-card-img">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/videos/posters/trone-floral.jpg"
                alt="Agence événementielle L'Œil Org"
              />
            </div>
            <div className="univers-card-body">
              <div className="univers-card-icon" aria-hidden="true">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="9" cy="14.5" r="5" />
                  <circle cx="15" cy="14.5" r="5" />
                  <path d="M10 4.5h4l1 2-3 2.5-3-2.5z" />
                </svg>
              </div>
              <h2>
                L&apos;Agence<br />Événementielle
              </h2>
              <p>Mariages, dots royales, scénographies et shows live.</p>
              <Link href="/evenementiel" className="text-link">
                Explorer l&apos;agence →
              </Link>
            </div>
          </article>
        </section>

        {/* ── 3. SÉQUENCE CINÉMA PLEINE LARGEUR (VIDÉO ARRIÈRE-PLAN) */}
        <div style={{ marginTop: 92 }}>
          <CinemaBanner
            src={vSalle.src}
            poster={vSalle.poster}
            kicker="L'Œil Org · Cotonou"
            title="L’unique regard pour"
            emphasis="la magie de vos événements."
            subtitle="De la transformation complète d’une salle jusqu’à l’arrivée de vos invités, chaque lumière et chaque drapé racontent votre histoire."
            ctaLabel="Explorer nos réalisations filmées →"
            ctaHref="/realisations"
          />
        </div>

        {/* ── 4. TRIPTYQUE ÉDITORIAL ASYMÉTRIQUE (VIDÉOS AU SURVOL) */}
        <section className="content-section">
          <Reveal>
            <div className="gallery-heading">
              <div className="gallery-heading-rule">
                <span aria-hidden="true" />
                <span className="kicker">Instants choisis · En mouvement</span>
                <span aria-hidden="true" />
              </div>
              <h2>
                L&apos;émotion, le faste<br />
                <em>&amp; la maîtrise.</em>
              </h2>
              <p>
                Touchez ou cliquez sur une séquence pour vivre le film en grand
                format avec le son.
              </p>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="triptych-editorial">
              <div className="triptych-left">
                <HoverVideoCard video={vEmotion} aspect="tall" />
              </div>
              <div className="triptych-right">
                <HoverVideoCard video={vSinguila} aspect="wide" />
                <HoverVideoCard video={vDot} aspect="wide" />
              </div>
            </div>

            <div style={{ textAlign: "center", marginTop: 40 }}>
              <Link href="/realisations" className="btn btn-outline">
                Voir le Lookbook complet ({videos.length} films) →
              </Link>
            </div>
          </Reveal>
        </section>

        {/* ── 5. GALERIE PHOTO RÉELLE ───────────────────────────── */}
        <section className="home-gallery" style={{ paddingTop: 20 }}>
          <Reveal>
            <div className="gallery-heading">
              <div className="gallery-heading-rule">
                <span aria-hidden="true" />
                <span className="kicker">Photographies · Mariages &amp; Cortèges</span>
                <span aria-hidden="true" />
              </div>
              <h2>
                Quelques instants<br />
                <em>capturés sur le vif</em>
              </h2>
            </div>

            <div className="gallery-grid">
              <Link href="/realisations" className="gallery-item">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/realisations/couple-noir-blanc.jpg"
                  alt="Couple de mariés L'Œil Org"
                  style={{ objectPosition: "center 20%" }}
                />
                <div className="gallery-item-overlay">
                  <span>Voir la galerie</span>
                </div>
              </Link>
              <Link href="/realisations" className="gallery-item">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/realisations/cortege-mariees-rouge.jpg"
                  alt="Mariées et demoiselles d'honneur"
                />
                <div className="gallery-item-overlay">
                  <span>Voir la galerie</span>
                </div>
              </Link>
              <Link href="/realisations" className="gallery-item">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/realisations/garcons-honneur-bleu.jpg"
                  alt="Mariés et garçons d'honneur"
                />
                <div className="gallery-item-overlay">
                  <span>Voir la galerie</span>
                </div>
              </Link>
            </div>
          </Reveal>
        </section>

        {/* ── 6. SIGNATURE (VRAIE FAÇADE DU SIÈGE) ──────────────── */}
        <Reveal>
          <section className="home-signature">
            <div className="signature-photo">
              <div className="signature-photo-frame" aria-hidden="true" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/localisation/facade.jpg"
                alt="Siège L'Œil Org à Gbèdjromèdé, Cotonou"
              />
              <span className="signature-photo-label">
                Gbèdjromèdé · Cotonou
              </span>
            </div>
            <div className="signature-copy">
              <span className="kicker">Notre maison</span>
              <h2>
                Un seul regard.<br />
                <em>Des émotions qui restent.</em>
              </h2>
              <p>
                Installée à Gbèdjromèdé (à côté de l&apos;immeuble APSONIC),
                L&apos;Œil Org réunit sous un même toit direction artistique
                événementielle et institut de beauté. De la première idée aux
                derniers préparatifs, nos équipes vous accompagnent avec écoute,
                créativité et exigence.
              </p>
              <Link href="/agence" className="text-link">
                Découvrir la maison &amp; la direction &nbsp;↗
              </Link>
            </div>
          </section>
        </Reveal>

        {/* ── 7. APPROCHE ───────────────────────────────────────── */}
        <section className="home-approach">
          <Reveal>
            <div className="approach-inner">
              <div className="approach-heading">
                <span className="kicker">Comment nous avançons</span>
                <h2>Votre projet, à votre image.</h2>
                <p>
                  Un accompagnement clair pour profiter pleinement de chaque
                  étape.
                </p>
              </div>
              <div className="approach-steps">
                <article className="approach-step">
                  <div className="approach-step-num">01</div>
                  <h3>On échange</h3>
                  <p>
                    Vous partagez vos envies, votre date et les détails qui
                    comptent.
                  </p>
                </article>
                <article className="approach-step">
                  <div className="approach-step-num">02</div>
                  <h3>On imagine</h3>
                  <p>
                    Nous construisons une proposition cohérente avec votre
                    occasion.
                  </p>
                </article>
                <article className="approach-step">
                  <div className="approach-step-num">03</div>
                  <h3>On donne vie</h3>
                  <p>
                    Nous préparons chaque étape pour que vous puissiez savourer
                    le moment.
                  </p>
                </article>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ── 8. NOS PARTENAIRES ────────────────────────────────── */}
        <Reveal>
          <PartnersSection />
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
