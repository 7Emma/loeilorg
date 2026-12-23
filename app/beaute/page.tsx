import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import EditorialHero from "@/components/ui/EditorialHero";
import HoverVideoCard from "@/components/ui/HoverVideoCard";
import Reveal from "@/components/ui/Reveal";
import { services } from "@/data/services";
import { getVideo } from "@/data/videos";

export const metadata: Metadata = {
  title: "Institut de Beauté",
  description:
    "Maquillage, maquillage de mariée, manucure, pédicure, coiffure et soins du visage et du corps à l'institut L'Œil Org à Gbèdjromèdé, Cotonou.",
};

export default function BeautyPage() {
  const beauty = services.filter((service) => service.category === "beaute");
  const vOnglerie = getVideo("onglerie-detail")!;
  const vPreparatifs = getVideo("preparatifs-mariee")!;
  const vDetail = getVideo("detail-mariee")!;

  return (
    <>
      <Navbar />
      <main>
        {/* 1. En-tête lumineux & apaisant avec fine courbe dorée */}
        <EditorialHero
          variant="light"
          kicker="L'Institut L'Œil Org · Gbèdjromèdé"
          title="Votre beauté"
          emphasis="sublimée"
          emphasisInline
          description="Une parenthèse calme et lumineuse : soins du visage et du corps, onglerie de précision, coiffure et mise en beauté mariée au cœur de Cotonou."
          ariaLabel="Institut de beauté"
        />

        {/* 2. Signature Beauté Mariée avec la VRAIE photo de mariée traditionnelle */}
        <Reveal>
          <section className="home-signature">
            <div className="signature-photo signature-photo-tall">
              <div className="signature-photo-frame" aria-hidden="true" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/realisations/mariee-traditionnelle.jpg"
                alt="Mise en beauté mariée signée L'Œil Org"
                style={{ objectPosition: "center 18%" }}
              />
              <span className="signature-photo-label">
                Institut · Signature Mariée
              </span>
            </div>
            <div className="signature-copy">
              <span className="kicker">
                Maquillage &amp; Accompagnement Jour J
              </span>
              <h2>
                Un éclat pensé
                <br />
                <em>pour durer toute la journée.</em>
              </h2>
              <p>
                Du soin préparatoire en cabine jusqu&apos;à la mise en beauté
                traditionnelle ou civile, nos maquilleuses travaillent chaque
                carnation avec finesse pour un teint lumineux, frais et sans
                surcharge.
              </p>
              <Link
                href="/reservation?service=maquillage-mariee&univers=beaute"
                className="btn btn-dark"
              >
                Réserver mon essai mariée &nbsp;↗
              </Link>
            </div>
          </section>
        </Reveal>

        {/* 3. Séquence sensorielle rapprochée : Onglerie, Gestes & Préparatifs */}
        <section className="beauty-atelier-section">
          <Reveal>
            <div className="beauty-atelier-inner">
              <div className="beauty-atelier-copy">
                <span className="kicker">
                  Détails &amp; Textures · En cabine
                </span>
                <h2>
                  La précision du geste,
                  <br />
                  <em>jusqu&apos;au bout des doigts.</em>
                </h2>
                <p>
                  Manucure, nail art, pédicure spa et préparatifs du matin de
                  mariage : prenez le temps d&apos;observer la finesse des
                  finitions dans nos courtes séquences rapprochées.
                </p>
                <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                  <Link
                    href="/prestations/manucure"
                    className="btn btn-dark btn-sm"
                  >
                    Découvrir l&apos;onglerie →
                  </Link>
                  <Link
                    href="/prestations/soins-beaute"
                    className="btn btn-outline btn-sm"
                  >
                    Soins visage &amp; corps
                  </Link>
                </div>
              </div>

              <div className="beauty-atelier-videos">
                <HoverVideoCard
                  video={vOnglerie}
                  aspect="portrait"
                  autoLoopVisible
                />
                <div className="beauty-atelier-stack">
                  <HoverVideoCard video={vPreparatifs} aspect="square" />
                  <HoverVideoCard video={vDetail} aspect="square" />
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* 4. Les 5 prestations de l'Institut (2 larges + 3 = 0 trou) */}
        <section className="content-section">
          <Reveal>
            <div className="gallery-heading">
              <div className="gallery-heading-rule">
                <span aria-hidden="true" />
                <span className="kicker">La Carte Beauté</span>
                <span aria-hidden="true" />
              </div>
              <h2>Prendre soin de vous</h2>
              <p>
                Choisissez votre soin à l&apos;institut ou réservez une mise en
                beauté pour votre prochaine occasion.
              </p>
            </div>

            <div
              className="service-grid service-grid-2"
              style={{ marginBottom: 28 }}
            >
              {beauty.slice(0, 2).map((service) => (
                <article className="service-card" key={service.slug}>
                  <Link
                    href={`/prestations/${service.slug}`}
                    className="service-card-media service-card-media-lg"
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

            <div className="service-grid">
              {beauty.slice(2).map((service) => (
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
      </main>
      <Footer />
    </>
  );
}
