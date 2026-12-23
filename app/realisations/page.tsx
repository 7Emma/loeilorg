import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import EditorialHero from "@/components/ui/EditorialHero";
import LookbookShowroom from "@/components/ui/LookbookShowroom";
import PhotoGalleryLightbox from "@/components/ui/PhotoGalleryLightbox";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Galerie & Réalisations",
  description:
    "Lookbook vidéo et photographies réelles des mariages, dots royales, scénographies et shows d'artistes signés L'Œil Org à Cotonou.",
};

const REAL_PHOTOS = [
  {
    src: "/images/realisations/mariee-traditionnelle.jpg",
    title: "Mise en beauté traditionnelle",
    caption: "Institut · Mariée & parures",
  },
  {
    src: "/images/realisations/couple-noir-blanc.jpg",
    title: "Portrait des mariés",
    caption: "Mariage · Émotion intemporelle",
  },
  {
    src: "/images/realisations/cortege-mariees-rouge.jpg",
    title: "Mariées & demoiselles d'honneur",
    caption: "Cortège · Harmonie & élégance",
  },
  {
    src: "/images/realisations/garcons-honneur-bleu.jpg",
    title: "Les mariés & garçons d'honneur",
    caption: "Cortège · Style & prestance",
  },
  {
    src: "/images/realisations/voiture-mariee.jpg",
    title: "Voiture des mariés habillée",
    caption: "Décoration · Arrivée d'exception",
  },
  {
    src: "/images/localisation/facade.jpg",
    title: "La Maison L'Œil Org",
    caption: "Gbèdjromèdé · Cotonou",
  },
];

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero sculpté avec courbe dorée, double CTA et onde crème */}
        <EditorialHero
          kicker="Lookbook · Événements · Beauté"
          title="Nos réalisations"
          italicLead="Mariages, événements, beauté et bien-être…"
          description="Découvrez l'univers L'Œil Org en mouvement : scénographies monumentales, dots royales, artistes invités et mises en beauté."
          image="/images/realisations-hero.jpg"
          imageAlt="Mariée rayonnante dans une grande salle de réception L'Œil Org"
          imagePosition="74% 18%"
          primaryCta={{ label: "Voir nos réalisations →", href: "#videos" }}
          secondaryCta={{
            label: "Prendre rendez-vous",
            href: "/reservation",
          }}
          showScrollCue
          ariaLabel="Nos réalisations"
        />

        {/* Lookbook Vidéo Natif (20 films HTML5, aperçu au survol + Lightbox Cinéma) */}
        <section className="content-section">
          <LookbookShowroom />
        </section>

        {/* Galerie de photographies réelles */}
        <section className="content-section" style={{ paddingTop: 0 }}>
          <Reveal>
            <div className="gallery-heading">
              <div className="gallery-heading-rule">
                <span aria-hidden="true" />
                <span className="kicker">Photographies réelles</span>
                <span aria-hidden="true" />
              </div>
              <h2>
                Instants <em>figés</em>
              </h2>
              <p>Cliquez sur une photographie pour l&apos;afficher en grand format.</p>
            </div>

            <PhotoGalleryLightbox photos={REAL_PHOTOS} />
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
