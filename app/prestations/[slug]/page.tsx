import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import EditorialHero from "@/components/ui/EditorialHero";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import HoverVideoCard from "@/components/ui/HoverVideoCard";
import { services } from "@/data/services";
import { getVideo } from "@/data/videos";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/prestations/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) {
    return { title: "Prestation introuvable" };
  }
  return {
    title: service.name,
    description: service.description,
    openGraph: {
      title: `${service.name} — L’Œil Org Cotonou`,
      description: service.description,
      images: [{ url: service.image, alt: service.name }],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: PageProps<"/prestations/[slug]">) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const isBeauty = service.category === "beaute";
  // Bannière d'ambiance de l'univers (différente de la photo principale de la fiche pour ne jamais répéter 2 fois la même image)
  const heroBg = isBeauty
    ? service.slug === "maquillage-mariee"
      ? "/images/services/soins-beaute.jpg"
      : "/images/services/maquillage-mariee.jpg"
    : service.slug === "decoration"
      ? "/images/services/mariages.jpg"
      : "/images/services/decoration.jpg";

  const related = services
    .filter((s) => s.category === service.category && s.slug !== service.slug)
    .slice(0, 3);
  const serviceVideo = service.videoSlug
    ? getVideo(service.videoSlug)
    : undefined;

  const waText = encodeURIComponent(
    `Bonjour L'Œil Org, je souhaite prendre rendez-vous pour la prestation : ${service.name}.`
  );

  return (
    <>
      <Navbar />
      <main>
        {/* Hero sculpté avec courbe dorée & onde crème */}
        <EditorialHero
          kicker={`${isBeauty ? "Institut de Beauté" : "Agence Événementielle"} · ${service.badge}`}
          title={service.name}
          description={service.description}
          image={heroBg}
          imageAlt={service.name}
          imagePosition="center 30%"
          primaryCta={{
            label: "Prendre rendez-vous ↗",
            href: `/reservation?service=${service.slug}&univers=${service.category}`,
          }}
          ariaLabel={service.name}
        />

        {/* Présentation éditoriale (même architecture que la page Agence & Accueil) */}
        <section className="content-section">
          <div className="about-grid" style={{ padding: "20px 0 40px" }}>
            <div className="about-copy">
              <span className="kicker">{service.badge} · L&apos;Œil Org</span>
              <h2>
                L&apos;excellence du détail,<br />
                <em>pensée pour vous.</em>
              </h2>
              <p>{service.longDescription}</p>

              <ul className="sdetail-includes-list" style={{ margin: "24px 0 32px" }}>
                {service.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div
                style={{
                  display: "flex",
                  gap: 14,
                  alignItems: "center",
                  flexWrap: "wrap",
                }}
              >
                <Link
                  href={`/reservation?service=${service.slug}&univers=${service.category}`}
                  className="btn btn-dark"
                >
                  Prendre rendez-vous &nbsp;↗
                </Link>
                <a
                  href={`https://wa.me/2290146564301?text=${waText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  <WhatsAppIcon size={16} />
                  WhatsApp
                </a>
              </div>
            </div>

            <div className="signature-photo signature-photo-tall">
              <div className="signature-photo-frame" aria-hidden="true" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={service.image}
                alt={service.name}
              />
              <span className="signature-photo-label">{service.meta}</span>
            </div>
          </div>
        </section>

        {/* Vidéo native de la prestation (si disponible) */}
        {serviceVideo && (
          <section className="content-section" style={{ paddingTop: 0 }}>
            <div
              className="hq-videos"
              style={{ marginTop: 0, borderTop: 0, paddingTop: 0 }}
            >
              <div className="hq-videos-copy">
                <span className="kicker">Séquence réelle · L&apos;Œil Org</span>
                <h2>
                  Voir la prestation<br />
                  <em>en mouvement.</em>
                </h2>
                <p>
                  Touchez ou cliquez pour ouvrir le film en grand format avec le
                  son.
                </p>
                <Link
                  href={`/reservation?service=${service.slug}&univers=${service.category}`}
                  className="btn btn-orange btn-sm"
                >
                  Prendre rendez-vous ↗
                </Link>
              </div>
              <div className="reels-grid reels-grid-1">
                <HoverVideoCard video={serviceVideo} aspect="portrait" />
              </div>
            </div>
          </section>
        )}

        {/* Déroulement en 3 étapes (même style architectural que l'accueil) */}
        <section className="home-approach">
          <div className="approach-inner">
            <div className="approach-heading">
              <span className="kicker">Déroulement</span>
              <h2>Comment se déroule la prestation</h2>
              <p>{service.meta}</p>
            </div>
            <div className="approach-steps">
              {service.steps.map((step, index) => (
                <article className="approach-step" key={step.title}>
                  <div className="approach-step-num">0{index + 1}</div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3 autres prestations du même univers */}
        <section className="content-section">
          <div className="gallery-heading">
            <div className="gallery-heading-rule">
              <span aria-hidden="true" />
              <span className="kicker">
                {isBeauty ? "Institut de Beauté" : "Agence Événementielle"}
              </span>
              <span aria-hidden="true" />
            </div>
            <h2>Autres prestations à découvrir</h2>
          </div>

          <div className="service-grid">
            {related.map((item) => (
              <article className="service-card" key={item.slug}>
                <Link
                  href={`/prestations/${item.slug}`}
                  className="service-card-media"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image} alt={item.name} loading="lazy" />
                </Link>
                <div className="card-copy">
                  <span className="kicker">{item.badge}</span>
                  <h3>
                    <Link href={`/prestations/${item.slug}`}>{item.name}</Link>
                  </h3>
                  <p>{item.description}</p>
                  <Link
                    className="text-link"
                    href={`/prestations/${item.slug}`}
                  >
                    Découvrir la prestation →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
