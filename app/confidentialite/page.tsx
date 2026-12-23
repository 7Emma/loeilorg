import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import EditorialHero from "@/components/ui/EditorialHero";
import "../legal.css";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "Politique de confidentialité et protection des données personnelles de L’Œil Org à Cotonou, conformément au Code du Numérique en République du Bénin.",
};

export default function ConfidentialitePage() {
  return (
    <>
      <Navbar />
      <main>
        <EditorialHero
          variant="light"
          kicker="Vie privée & confiance · Cotonou"
          title="Politique de"
          emphasis="confidentialité"
          emphasisInline
          description="Comment L'Œil Org protège vos coordonnées lors de vos demandes de rendez-vous, de devis et d'échanges WhatsApp."
          ariaLabel="Politique de confidentialité"
        />

        <section className="legal-section">
          <div className="legal-container">
            <article className="legal-block">
              <h2>1. Responsable du traitement</h2>
              <p>
                Les informations que vous choisissez de nous communiquer sont
                traitées par <strong>L&apos;Œil Org</strong> (Gbèdjromèdé, à
                côté de l&apos;immeuble APSONIC, Cotonou — RCCM : RB/COT/20 A
                56810 N · IFU : 0202011289915), conformément aux principes de
                protection des données personnelles applicables en République du
                Bénin (Code du Numérique).
              </p>
            </article>

            <article className="legal-block">
              <h2>2. Données collectées &amp; fonctionnement des formulaires</h2>
              <p>
                Ce site vitrine est conçu de manière respectueuse de votre vie
                privée :
              </p>
              <ul className="legal-list">
                <li>
                  Les formulaires <strong>Contact</strong> et{" "}
                  <strong>Prendre rendez-vous</strong> préparent un message
                  récapitulatif que vous choisissez vous-même d&apos;envoyer via{" "}
                  <strong>WhatsApp</strong> (nom, téléphone, prestation, date
                  souhaitée et précisions).
                </li>
                <li>
                  <strong>Aucun stockage caché en base de données</strong> n&apos;est
                  effectué sans votre action d&apos;envoi volontaire.
                </li>
                <li>
                  Nous ne déposons <strong>aucun cookie publicitaire</strong> ni
                  traceur tiers intrusif sur votre navigateur.
                </li>
              </ul>
            </article>

            <article className="legal-block">
              <h2>3. Finalité de l&apos;utilisation</h2>
              <p>
                Les coordonnées transmises lors de nos échanges par téléphone,
                WhatsApp ou e-mail servent exclusivement à :
              </p>
              <ul className="legal-list">
                <li>
                  Confirmer et organiser vos rendez-vous à l&apos;Institut de
                  Beauté ou en déplacement.
                </li>
                <li>
                  Étudier, chiffrer et coordonner votre projet événementiel
                  (mariage, dot, décoration, réception).
                </li>
                <li>
                  Répondre à vos demandes de renseignements ou de partenariat.
                </li>
              </ul>
              <p>
                Vos informations ne sont jamais vendues ni cédées à des tiers à
                des fins commerciales.
              </p>
            </article>

            <article className="legal-block">
              <h2>4. Vos droits</h2>
              <p>
                Conformément à la réglementation béninoise relative à la
                protection des données à caractère personnel, vous disposez
                d&apos;un droit d&apos;accès, de rectification,
                d&apos;opposition et de suppression des données vous concernant.
              </p>
              <p>
                Pour exercer vos droits ou poser toute question, écrivez-nous à{" "}
                <a href="mailto:loeilorg@gmail.com">loeilorg@gmail.com</a> ou
                contactez-nous au{" "}
                <a href="tel:+2290146564301">+229 01 46 56 43 01</a> ou au{" "}
                <a href="tel:+2290129261561">+229 01 29 26 15 61</a>.
              </p>
            </article>

            <div className="legal-meta-note">
              <span>Dernière mise à jour : 2026 · Cotonou, Bénin</span>
              <Link href="/mentions-legales" className="text-link">
                Consulter les mentions légales →
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
