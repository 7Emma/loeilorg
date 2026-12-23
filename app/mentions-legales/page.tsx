import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import EditorialHero from "@/components/ui/EditorialHero";
import "../legal.css";

export const metadata: Metadata = {
  title: "Mentions légales",
  description:
    "Mentions légales officielles de L’Œil Org à Cotonou, Bénin : éditeur, RCCM, IFU, coordonnées et propriété intellectuelle.",
};

export default function MentionsLegalesPage() {
  return (
    <>
      <Navbar />
      <main>
        <EditorialHero
          variant="light"
          kicker="Informations officielles · Bénin"
          title="Mentions"
          emphasis="légales"
          emphasisInline
          description="Identification de l'entreprise L'Œil Org, coordonnées officielles à Cotonou et conditions d'utilisation du site."
          ariaLabel="Mentions légales"
        />

        <section className="legal-section">
          <div className="legal-container">
            <article className="legal-block">
              <h2>1. Éditeur du site</h2>
              <p>
                Le présent site est édité par <strong>L&apos;Œil Org</strong>,
                maison de beauté et d&apos;ingénierie événementielle établie en
                République du Bénin.
              </p>
              <ul className="legal-list">
                <li>
                  <strong>Dénomination :</strong> L&apos;Œil Org
                </li>
                <li>
                  <strong>Siège social :</strong> Quartier Gbèdjromèdé, près du
                  centre d&apos;accueil, à côté de l&apos;immeuble APSONIC —
                  Cotonou, République du Bénin
                </li>
                <li>
                  <strong>RCCM :</strong> RB/COT/20 A 56810 N
                </li>
                <li>
                  <strong>IFU :</strong> 0202011289915
                </li>
                <li>
                  <strong>Téléphones :</strong>{" "}
                  <a href="tel:+2290146564301">+229 01 46 56 43 01</a> ·{" "}
                  <a href="tel:+2290129261561">+229 01 29 26 15 61</a>
                </li>
                <li>
                  <strong>Adresse e-mail :</strong>{" "}
                  <a href="mailto:loeilorg@gmail.com">loeilorg@gmail.com</a>
                </li>
              </ul>
            </article>

            <article className="legal-block">
              <h2>2. Activités &amp; prestations</h2>
              <p>
                L&apos;Œil Org propose des prestations d&apos;institut de beauté
                (maquillage, maquillage de mariée, manucure, pédicure, coiffure,
                soins du visage et du corps), un espace mode (prêt-à-porter et
                accessoires sur place) ainsi que des services d&apos;organisation,
                de décoration, de scénographie et de coordination d&apos;événements
                privés, traditionnels et professionnels.
              </p>
              <p>
                Les informations présentées sur le site ont une valeur
                indicative. Tout projet événementiel ou forfait sur mesure fait
                l&apos;objet d&apos;un échange préalable et d&apos;un devis
                personnalisé validé avec le client.
              </p>
            </article>

            <article className="legal-block">
              <h2>3. Propriété intellectuelle</h2>
              <p>
                L&apos;ensemble des éléments composant ce site (marque{" "}
                <strong>L&apos;Œil Org</strong>, logo, textes, photographies,
                vidéos, créations graphiques et architecture) est protégé par
                les dispositions légales relatives à la propriété
                intellectuelle.
              </p>
              <p>
                Toute reproduction, représentation, modification ou diffusion,
                totale ou partielle, sans autorisation écrite préalable de
                L&apos;Œil Org est strictement interdite.
              </p>
            </article>

            <article className="legal-block">
              <h2>4. Responsabilité &amp; liens externes</h2>
              <p>
                L&apos;Œil Org s&apos;efforce d&apos;assurer l&apos;exactitude
                et la mise à jour des informations publiées sur ce site. Les
                liens vers des services tiers (WhatsApp, Google Maps, réseaux
                sociaux) sont proposés à titre pratique ; L&apos;Œil Org ne
                saurait être tenue responsable du contenu ou du fonctionnement
                de ces plateformes externes.
              </p>
            </article>

            <article className="legal-block">
              <h2>5. Protection des données</h2>
              <p>
                Les modalités de traitement de vos échanges et demandes de
                rendez-vous sont détaillées sur notre page dédiée :{" "}
                <Link href="/confidentialite">
                  Politique de confidentialité →
                </Link>
              </p>
            </article>

            <div className="legal-meta-note">
              <span>Dernière mise à jour : 2026 · Cotonou, Bénin</span>
              <Link href="/contact" className="text-link">
                Contacter la maison →
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
