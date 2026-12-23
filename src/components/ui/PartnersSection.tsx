import Link from "next/link";
import { partners, type PartnerEmblem } from "@/data/partners";

function PartnerCrest({ emblem }: { emblem: PartnerEmblem }) {
  switch (emblem) {
    case "aperture":
      return (
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.35"
          aria-hidden="true"
        >
          <circle cx="16" cy="16" r="12.5" />
          <circle cx="16" cy="16" r="5" />
          <path d="M16 3.5 20.5 12M26.8 9.8 18.5 13.5M26.8 22.2 18.5 18.5M16 28.5 11.5 20M5.2 22.2 13.5 18.5M5.2 9.8 13.5 13.5" />
        </svg>
      );
    case "hexagon":
      return (
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.35"
          aria-hidden="true"
        >
          <polygon points="16,3 27,9.5 27,22.5 16,29 5,22.5 5,9.5" />
          <path d="M12 11v10M20 11v10M12 16h8" strokeWidth="1.5" />
        </svg>
      );
    case "stage":
      return (
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.35"
          aria-hidden="true"
        >
          <path d="M16 4v24M10 10v12M22 10v12M5 14v4M27 14v4" strokeLinecap="round" />
        </svg>
      );
    case "couture":
      return (
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.35"
          aria-hidden="true"
        >
          <path d="M16 4 27 16 16 28 5 16 16 4Z" />
          <path d="M16 9.5 21.5 16 16 22.5 10.5 16 16 9.5Z" />
        </svg>
      );
    case "arch":
      return (
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.35"
          aria-hidden="true"
        >
          <path d="M7 27V14a9 9 0 0 1 18 0v13" />
          <path d="M11.5 27V15.5a4.5 4.5 0 0 1 9 0V27" />
          <path d="M4.5 27h23" strokeLinecap="round" />
        </svg>
      );
    case "gastronomy":
      return (
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.35"
          aria-hidden="true"
        >
          <circle cx="16" cy="8.5" r="1.8" />
          <path d="M6 21a10 10 0 0 1 20 0" />
          <path d="M4 21h24M7 24.5h18" strokeLinecap="round" />
        </svg>
      );
  }
}

export default function PartnersSection() {
  return (
    <section
      id="partenaires"
      className="partners-section"
      aria-label="Nos partenaires et collaborateurs"
    >
      <div className="partners-inner">
        <div className="gallery-heading">
          <div className="gallery-heading-rule">
            <span aria-hidden="true" />
            <span className="kicker">Réseau d&apos;excellence · Cotonou</span>
            <span aria-hidden="true" />
          </div>
          <h2>
            Nos <em>partenaires</em> &amp; collaborateurs
          </h2>
          <p>
            Des studios et collaborateurs de confiance qui accompagnent la mise
            en image et la réussite des événements signés L&apos;Œil Org.
          </p>
        </div>

        <div className="partners-wall">
          {partners.map((partner) => {
            const inner = partner.logo ? (
              <div className="partner-real-logo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={partner.logo} alt={partner.name} loading="lazy" />
                <span className="partner-submark">{partner.submark}</span>
              </div>
            ) : (
              <div className="partner-lockup">
                <span className="partner-emblem">
                  <PartnerCrest emblem={partner.emblem} />
                </span>
                <span className="partner-wordmark">{partner.wordmark}</span>
                <span className="partner-submark">{partner.submark}</span>
              </div>
            );

            return partner.url ? (
              <a
                key={partner.id}
                href={partner.url}
                target="_blank"
                rel="noopener noreferrer"
                className="partner-tile partner-tile-link"
                aria-label={`${partner.name} — ${partner.submark}`}
              >
                {inner}
              </a>
            ) : (
              <div key={partner.id} className="partner-tile">
                {inner}
              </div>
            );
          })}
        </div>

        <div className="partners-foot">
          <p>
            Vous êtes lieu de réception, créateur, photographe, traiteur ou
            artiste et souhaitez rejoindre notre réseau&nbsp;?
          </p>
          <Link href="/contact" className="text-link">
            Devenir partenaire →
          </Link>
        </div>
      </div>
    </section>
  );
}
