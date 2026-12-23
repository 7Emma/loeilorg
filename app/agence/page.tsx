import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import EditorialHero from "@/components/ui/EditorialHero";
import HoverVideoCard from "@/components/ui/HoverVideoCard";
import PartnersSection from "@/components/ui/PartnersSection";
import Reveal from "@/components/ui/Reveal";
import { getVideo } from "@/data/videos";

export const metadata: Metadata = {
  title: "L’agence & l’institut",
  description:
    "Découvrez la Maison L’Œil Org à Gbèdjromèdé (Cotonou) : nos locaux, nos deux PDG, notre vision et nos espaces d’accueil.",
};

export default function AgencyPage() {
  const pdg1 = getVideo("pdg-direction-1")!;
  const pdg2 = getVideo("pdg-direction-2")!;
  const visiteSiege = getVideo("visite-siege")!;

  return (
    <>
      <Navbar />
      <main>
        {/* Hero sculpté avec la vraie façade du siège L'Œil Org + barre 4 atouts */}
        <EditorialHero
          kicker="Maison · Beauté · Événementiel"
          title="La Maison"
          emphasis="L’Œil Org"
          italicLead="Un lieu d’exception dédié à la beauté, à l’art et aux événements à Cotonou."
          image="/images/localisation/facade.jpg"
          imageAlt="Façade du siège L'Œil Org à Gbèdjromèdé, Cotonou"
          imagePosition="center 12%"
          framedRight
          primaryCta={{
            label: "Découvrir notre univers ›",
            href: "#direction",
          }}
          pillars={[
            {
              icon: "diamond",
              label: "Un cadre élégant",
              strong: "et moderne",
            },
            {
              icon: "lotus",
              label: "Des prestations",
              strong: "haut de gamme",
            },
            {
              icon: "team",
              label: "Une équipe passionnée",
              strong: "à votre service",
            },
            {
              icon: "star",
              label: "Une expérience unique",
              strong: "à chaque événement",
            },
          ]}
          ariaLabel="La Maison L'Œil Org"
        />

        {/* À propos */}
        <section className="content-section">
          <Reveal>
            <div className="about-grid" style={{ paddingTop: 12 }}>
              <div className="about-copy">
                <span className="kicker">Notre vision</span>
                <h2>
                  L&apos;unique regard pour
                  <br />
                  <em>la magie de vos événements.</em>
                </h2>
                <p>
                  Implantée à Cotonou dans le quartier de Gbèdjromèdé (à côté de
                  l&apos;immeuble APSONIC), <strong>L&apos;Œil Org</strong>{" "}
                  accompagne les couples, les familles et les entreprises qui
                  souhaitent vivre leurs plus beaux moments avec sérénité.
                </p>
                <p>
                  Du soin visage et corps en cabine à notre espace mode
                  (prêt-à-porter et accessoires sur place), jusqu&apos;à la
                  scénographie de salle et la coordination complète de vos
                  mariages avec artistes invités, chaque détail est pensé pour
                  rester gravé.
                </p>
                <Link href="/reservation" className="btn btn-dark">
                  Prendre rendez-vous &nbsp;↗
                </Link>
              </div>
              <Image
                src="/images/localisation/hall-mezzanine.jpg"
                alt="Hall d'accueil de L'Œil Org à Gbèdjromèdé, Cotonou"
                width={1200}
                height={1600}
              />
            </div>
          </Reveal>

          {/* ── LA DIRECTION : LES DEUX PDG (VIDÉOS NATIVES) ────────── */}
          <Reveal>
            <div id="direction" className="hq-videos">
              <div className="hq-videos-copy">
                <span className="kicker">La Direction · Les deux PDG</span>
                <h2>
                  Rencontrez les visages
                  <br />
                  <em>qui dirigent L&apos;Œil Org.</em>
                </h2>
                <p>
                  Nos deux dirigeantes vous ouvrent les portes de leurs bureaux
                  et partagent l&apos;exigence qui guide chaque mariage, chaque
                  cérémonie de dot et chaque soin à l&apos;institut. Cliquez sur
                  une vidéo pour les écouter en grand format.
                </p>
                <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                  <Link href="/reservation" className="btn btn-orange btn-sm">
                    Rencontrer l&apos;équipe ↗
                  </Link>
                  <Link
                    href="/realisations"
                    className="btn btn-outline btn-sm"
                  >
                    Voir le Lookbook cinéma
                  </Link>
                </div>
              </div>
              <div className="editorial-duo">
                <HoverVideoCard video={pdg1} aspect="portrait" />
                <HoverVideoCard video={pdg2} aspect="portrait" />
              </div>
            </div>
          </Reveal>

          {/* ── NOTRE SIÈGE À GBÈDJROMÈDÉ (VRAIES PHOTOS + VIDÉO) ───── */}
          <Reveal>
            <div className="hq-showcase">
              <div className="gallery-heading">
                <div className="gallery-heading-rule">
                  <span aria-hidden="true" />
                  <span className="kicker">Nos espaces · Cotonou</span>
                  <span aria-hidden="true" />
                </div>
                <h2>
                  Notre maison à <em>Gbèdjromèdé</em>
                </h2>
                <p>
                  Découvrez notre siège et nos espaces d&apos;accueil situés à
                  côté de l&apos;immeuble APSONIC.
                </p>
              </div>

              <div className="hq-grid">
                <div className="hq-card hq-main">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/localisation/facade.jpg"
                    alt="Façade du siège L'Œil Org à Gbèdjromèdé, Cotonou"
                    loading="lazy"
                  />
                  <span className="hq-caption">
                    Façade · Gbèdjromèdé, Cotonou
                  </span>
                </div>
                <div className="hq-row-3">
                  <div className="hq-card">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/localisation/reception-etage.jpg"
                      alt="Espace réception et accueil L'Œil Org"
                      loading="lazy"
                    />
                    <span className="hq-caption">Accueil &amp; Réception</span>
                  </div>
                  <div className="hq-card">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/localisation/salon-accueil.jpg"
                      alt="Salon de réception et showroom L'Œil Org"
                      loading="lazy"
                    />
                    <span className="hq-caption">
                      Showroom Mode &amp; Lounge
                    </span>
                  </div>
                  <HoverVideoCard video={visiteSiege} aspect="portrait" />
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* Piliers */}
        <section className="agency-pillars-section">
          <div className="agency-pillars-inner">
            <div className="agency-pillars-title">
              <span className="kicker">Notre manière de faire</span>
              <h2>
                La même attention,
                <br />à chaque étape.
              </h2>
            </div>
            <article className="pillar-item">
              <span>01</span>
              <h3>L&apos;écoute</h3>
              <p>Comprendre vos envies avant de proposer une direction.</p>
            </article>
            <article className="pillar-item">
              <span>02</span>
              <h3>Le regard</h3>
              <p>
                Accorder les couleurs, les gestes et les détails à votre
                univers.
              </p>
            </article>
            <article className="pillar-item">
              <span>03</span>
              <h3>La présence</h3>
              <p>
                Rester à vos côtés avec clarté, de la préparation au jour J.
              </p>
            </article>
          </div>
        </section>

        {/* Nos partenaires */}
        <PartnersSection />
      </main>
      <Footer />
    </>
  );
}
