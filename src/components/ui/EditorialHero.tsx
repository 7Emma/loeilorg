import Link from "next/link";
import "./EditorialHero.css";

export type HeroCta = {
  label: string;
  href: string;
  icon?: "arrow" | "play";
};

export type HeroPillar = {
  icon: "diamond" | "lotus" | "team" | "star";
  label: string;
  strong?: string;
};

function PillarIcon({ name }: { name: HeroPillar["icon"] }) {
  switch (name) {
    case "diamond":
      return (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M6 3h12l4 6-10 12L2 9l4-6z" />
          <path d="M2 9h20M12 21 8.5 9 12 3l3.5 6L12 21z" />
        </svg>
      );
    case "lotus":
      return (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 4c2.4 3.2 3.2 6.2 3.2 9.2A3.2 3.2 0 0 1 12 16.4a3.2 3.2 0 0 1-3.2-3.2C8.8 10.2 9.6 7.2 12 4z" />
          <path d="M8.8 13.5C6.2 12.8 4.4 10.8 3.5 8c2.8.4 4.9 1.8 6.1 4.1" />
          <path d="M15.2 13.5c2.6-.7 4.4-2.7 5.3-5.5-2.8.4-4.9 1.8-6.1 4.1" />
          <path d="M4 18.5c2.6 1 5.3 1.5 8 1.5s5.4-.5 8-1.5" />
        </svg>
      );
    case "team":
      return (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="9" cy="8" r="3" />
          <path d="M3.5 19a5.5 5.5 0 0 1 11 0" />
          <circle cx="16.5" cy="9.5" r="2.3" />
          <path d="M15.5 19a4.5 4.5 0 0 1 5-4.4" />
        </svg>
      );
    case "star":
      return (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m12 3 2.5 5.4 6 .7-4.4 4.1 1.1 5.9L12 16.2 6.8 19.1l1.1-5.9-4.4-4.1 6-.7L12 3z" />
        </svg>
      );
  }
}

export default function EditorialHero({
  variant = "sculpted",
  kicker,
  title,
  emphasis,
  emphasisInline = false,
  italicLead,
  description,
  image,
  imageAlt = "",
  imagePosition = "center 25%",
  mobileImagePosition,
  framedRight = false,
  primaryCta,
  secondaryCta,
  showScrollCue = false,
  pillars,
  ariaLabel,
}: {
  variant?: "sculpted" | "light";
  kicker: string;
  title: string;
  emphasis?: string;
  emphasisInline?: boolean;
  italicLead?: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
  mobileImagePosition?: string;
  /** Pour une photo d'architecture (ex. façade du siège) à afficher entière sur la droite */
  framedRight?: boolean;
  primaryCta?: HeroCta;
  secondaryCta?: HeroCta;
  showScrollCue?: boolean;
  pillars?: HeroPillar[];
  ariaLabel?: string;
}) {
  if (variant === "light") {
    return (
      <section
        className="ed-hero ed-hero-light"
        aria-label={ariaLabel ?? title}
      >
        {/* Fine courbe dorée en écho avec le reste du site */}
        <svg
          className="ed-hero-arc ed-hero-arc-light"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="edLightGold"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#d46a16" stopOpacity="0.1" />
              <stop offset="48%" stopColor="#d46a16" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#e6b888" stopOpacity="0.12" />
            </linearGradient>
          </defs>
          <path
            d="M -40 24 C 360 10, 760 120, 1280 320"
            fill="none"
            stroke="url(#edLightGold)"
            strokeWidth="1.35"
          />
          <path
            d="M 1020 320 C 1180 230, 1320 220, 1480 120"
            fill="none"
            stroke="url(#edLightGold)"
            strokeWidth="1"
            opacity="0.7"
          />
        </svg>

        <div className="ed-hero-light-inner">
          <div className="ed-kicker-row ed-kicker-row-light">
            <span className="ed-kicker-line" aria-hidden="true" />
            <span className="kicker">{kicker}</span>
            <span
              className="ed-kicker-line ed-kicker-line-rev"
              aria-hidden="true"
            />
          </div>
          <h1>
            {title}
            {emphasis && (
              <>
                {emphasisInline ? " " : <br />}
                <em>{emphasis}</em>
              </>
            )}
          </h1>
          {description && <p>{description}</p>}
        </div>
      </section>
    );
  }

  return (
    <div className={`ed-hero-shell${pillars ? " has-pillars" : ""}`}>
      <section
        className={`ed-hero ed-hero-sculpted${framedRight ? " is-framed-right" : ""}`}
        aria-label={ariaLabel ?? title}
      >
        {/* Photo de fond immersive */}
        {image && (
          <div className="ed-hero-media" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={image}
              alt={imageAlt}
              fetchPriority="high"
              className="ed-hero-img"
              style={
                {
                  "--hero-pos": imagePosition,
                  "--hero-pos-mobile": mobileImagePosition ?? imagePosition,
                } as React.CSSProperties
              }
            />
          </div>
        )}

        {/* Voile chocolat sculpté à gauche */}
        <div className="ed-hero-veil" aria-hidden="true" />

        {/* Filet soyeux doré en écho au footer */}
        <svg
          className="ed-hero-arc"
          viewBox="0 0 1440 540"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="edHeroGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#e6b888" stopOpacity="0.6" />
              <stop offset="52%" stopColor="#d46a16" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#e6b888" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <path
            d="M -20 38 C 360 18, 690 165, 1140 536"
            fill="none"
            stroke="url(#edHeroGold)"
            strokeWidth="1.4"
          />
          <path
            d="M -20 72 C 330 56, 650 200, 1060 536"
            fill="none"
            stroke="url(#edHeroGold)"
            strokeWidth="0.85"
            opacity="0.45"
          />
        </svg>

        {/* Contenu éditorial à gauche */}
        <div className="ed-hero-inner">
          <div className="ed-hero-copy">
            <div className="ed-kicker-row">
              <span className="kicker">{kicker}</span>
              <span className="ed-kicker-line" aria-hidden="true" />
            </div>

            <h1>
              {title}
              {emphasis && (
                <>
                  {emphasisInline ? " " : <br />}
                  <em>{emphasis}</em>
                </>
              )}
            </h1>

            {italicLead && <p className="ed-hero-italic-lead">{italicLead}</p>}
            {description && <p className="ed-hero-desc">{description}</p>}

            {(primaryCta || secondaryCta) && (
              <div className="ed-hero-actions">
                {primaryCta && (
                  <Link href={primaryCta.href} className="btn btn-orange">
                    {primaryCta.label}
                  </Link>
                )}
                {secondaryCta && (
                  <Link href={secondaryCta.href} className="ed-hero-btn-ghost">
                    {secondaryCta.icon === "play" && (
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <polygon
                          points="10,8 16,12 10,16"
                          fill="currentColor"
                          stroke="none"
                        />
                      </svg>
                    )}
                    <span>{secondaryCta.label}</span>
                  </Link>
                )}
              </div>
            )}

            {showScrollCue && (
              <div className="ed-hero-scroll" aria-hidden="true">
                <span className="ed-scroll-mouse" />
                <span>Défiler pour découvrir</span>
              </div>
            )}
          </div>
        </div>

        {/* Onde crème organique en bas du Hero */}
        {!pillars && (
          <svg
            className="ed-hero-wave"
            viewBox="0 0 1440 84"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0,18 C260,72 520,2 860,34 C1120,58 1310,68 1440,54 L1440,84 L0,84 Z"
              fill="#fbf8f3"
            />
          </svg>
        )}
      </section>

      {/* Barre flottante des 4 atouts (ex. page La Maison / Agence) */}
      {pillars && pillars.length > 0 && (
        <div className="ed-hero-pillars-wrap">
          <div className="ed-hero-pillars">
            {pillars.map((item) => (
              <div className="ed-pillar-item" key={item.label}>
                <span className="ed-pillar-ico">
                  <PillarIcon name={item.icon} />
                </span>
                <p>
                  {item.label}
                  {item.strong && (
                    <>
                      {" "}
                      <strong>{item.strong}</strong>
                    </>
                  )}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
