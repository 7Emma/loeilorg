import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main>
        <section className="not-found-section">
          <div className="not-found-inner">
            <span className="kicker">Page introuvable · 404</span>
            <h1>
              Cette page n&apos;existe pas<br />
              <em>ou a été déplacée.</em>
            </h1>
            <p>
              Retrouvez nos prestations beauté, nos célébrations sur mesure ou
              prenez rendez-vous directement avec notre équipe à Cotonou.
            </p>
            <div className="not-found-actions">
              <Link href="/" className="btn btn-dark">
                Retour à l&apos;accueil
              </Link>
              <Link href="/reservation" className="btn btn-outline">
                Prendre rendez-vous ↗
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
