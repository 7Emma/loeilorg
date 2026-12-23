import { useId } from "react";

export default function FooterBridge({
  lead = "Chaque détail compte. Nous avons hâte de donner vie à",
  emphasis = "vos envies.",
  compactSpacing = false,
}: {
  lead?: string;
  emphasis?: string;
  /** Réduit légèrement l'espace supérieur quand le pont suit déjà une section espacée (ex. /contact) */
  compactSpacing?: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  const gradMain = `footerBridgeGold-${uid}`;
  const gradSilk = `footerBridgeSilk-${uid}`;

  return (
    <div
      className={`footer-bridge${compactSpacing ? " footer-bridge-tight" : ""}`}
    >
      <div className="footer-bridge-quote">
        <span className="footer-bridge-rule" aria-hidden="true" />
        <p>
          {lead} <em>{emphasis}</em>
        </p>
        <span
          className="footer-bridge-rule footer-bridge-rule-rev"
          aria-hidden="true"
        />
      </div>

      <div className="footer-bridge-stage" aria-hidden="true">
        <svg
          className="footer-bridge-wave"
          viewBox="0 0 1440 112"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id={gradMain} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#e6b888" stopOpacity="0.22" />
              <stop offset="32%" stopColor="#d46a16" stopOpacity="0.62" />
              <stop offset="50%" stopColor="#e6b888" stopOpacity="0.88" />
              <stop offset="72%" stopColor="#d46a16" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#e6b888" stopOpacity="0.32" />
            </linearGradient>
            <linearGradient id={gradSilk} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#e6b888" stopOpacity="0.06" />
              <stop offset="45%" stopColor="#d46a16" stopOpacity="0.44" />
              <stop offset="82%" stopColor="#d46a16" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#e6b888" stopOpacity="0.25" />
            </linearGradient>
          </defs>

          {/* Fil doré secondaire (courbe soyeuse qui croise la vague) */}
          <path
            d="M0,66 C260,52 500,72 720,64 C960,56 1200,52 1440,6"
            fill="none"
            stroke={`url(#${gradSilk})`}
            strokeWidth="1.25"
          />

          {/* Remplissage chocolat profond raccordé sans couture au Footer */}
          <path
            d="M0,18 C160,64 310,84 470,76 C575,70 645,56 720,56 C795,56 865,72 980,78 C1140,86 1290,56 1440,24 L1440,112 L0,112 Z"
            fill="#1b0e08"
          />

          {/* Liseré doré principal suivant le galbe de la vague */}
          <path
            d="M0,18 C160,64 310,84 470,76 C575,70 645,56 720,56 C795,56 865,72 980,78 C1140,86 1290,56 1440,24"
            fill="none"
            stroke={`url(#${gradMain})`}
            strokeWidth="1.9"
          />
        </svg>

        <span className="footer-bridge-medallion">
          <svg
            width="28"
            height="28"
            viewBox="0 0 36 36"
            fill="none"
            stroke="#2e180d"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path
              d="M6 15.5C9.5 10.2 14.2 8 19.5 9.2"
              stroke="#d46a16"
              strokeWidth="2.2"
            />
            <path d="M4.5 19.5C8 14 13 11.5 18 11.5S28 14 31.5 19.5C28 24.5 23 27 18 27S8 24.5 4.5 19.5Z" />
            <circle cx="18" cy="19.2" r="4.3" fill="#2e180d" stroke="none" />
            <circle cx="19.4" cy="17.8" r="1.2" fill="#fbf8f3" stroke="none" />
            <path
              d="M11.5 26.8C15 28.5 20.5 28.5 24.5 26.4"
              stroke="#d46a16"
              strokeWidth="2"
            />
          </svg>
        </span>
      </div>
    </div>
  );
}
