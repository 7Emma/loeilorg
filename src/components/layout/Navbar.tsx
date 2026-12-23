"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import "./NavbarMenu.css";

type ServiceIconName =
  | "brush"
  | "bride"
  | "manicure"
  | "pedicure"
  | "lotus"
  | "rings"
  | "crown"
  | "camera"
  | "cake"
  | "sparkle"
  | "arch"
  | "music";

type Service = {
  slug: string;
  name: string;
  desc: string;
  image: string;
  icon: ServiceIconName;
};

type Group = {
  key: "beaute" | "evenementiel";
  kicker: string;
  title: string;
  lead: string;
  href: string;
  linkLabel: string;
  defaultImage: string;
  defaultLabel: string;
  items: Service[];
};

const img = (slug: string) => `/images/services/${slug}.jpg`;

const GROUPS: Group[] = [
  {
    key: "beaute",
    kicker: "Institut de beauté",
    title: "Sublimez votre beauté",
    lead: "Des soins et une expertise haut de gamme pour révéler votre éclat naturel.",
    href: "/beaute",
    linkLabel: "Découvrir l’institut",
    defaultImage: "/images/contact-editorial.jpg",
    defaultLabel: "Institut · Cotonou",
    items: [
      {
        slug: "maquillage",
        name: "Maquillage",
        desc: "Un teint lumineux pour toutes vos occasions.",
        image: img("maquillage"),
        icon: "brush",
      },
      {
        slug: "maquillage-mariee",
        name: "Maquillage de mariée",
        desc: "Essai, jour J et retouches.",
        image: "/images/realisations/mariee-traditionnelle.jpg",
        icon: "bride",
      },
      {
        slug: "manucure",
        name: "Manucure",
        desc: "Pose, soin et finitions soignées.",
        image: img("manucure"),
        icon: "manicure",
      },
      {
        slug: "pedicure",
        name: "Pédicure",
        desc: "Des pieds soignés, du soin à la couleur.",
        image: img("pedicure"),
        icon: "pedicure",
      },
      {
        slug: "soins-beaute",
        name: "Soins de beauté",
        desc: "Visage, corps, peau et conseils personnalisés.",
        image: img("soins-beaute"),
        icon: "lotus",
      },
    ],
  },
  {
    key: "evenementiel",
    kicker: "Agence événementielle",
    title: "Créez des moments inoubliables",
    lead: "Une organisation sur mesure pour tous vos grands événements au Bénin.",
    href: "/evenementiel",
    linkLabel: "Explorer l’agence",
    defaultImage: img("decoration"),
    defaultLabel: "Événements · Cotonou",
    items: [
      {
        slug: "mariages",
        name: "Mariages",
        desc: "Organisation complète, de A à Z.",
        image: img("mariages"),
        icon: "rings",
      },
      {
        slug: "dots",
        name: "Dots & Cérémonies",
        desc: "Tradition et mise en scène élégante.",
        image: img("dots"),
        icon: "crown",
      },
      {
        slug: "pre-wedding",
        name: "Pré-wedding",
        desc: "Une séance pensée comme un court film.",
        image: img("pre-wedding"),
        icon: "camera",
      },
      {
        slug: "anniversaires",
        name: "Anniversaires",
        desc: "Des réceptions privées clés en main.",
        image: img("anniversaires"),
        icon: "cake",
      },
      {
        slug: "baptemes",
        name: "Baptêmes",
        desc: "Une célébration douce et soignée.",
        image: img("baptemes"),
        icon: "sparkle",
      },
      {
        slug: "decoration",
        name: "Décoration",
        desc: "Un décor cohérent avec votre histoire.",
        image: img("decoration"),
        icon: "arch",
      },
      {
        slug: "choregraphie",
        name: "Chorégraphie",
        desc: "Entrée des mariés et animations.",
        image: img("choregraphie"),
        icon: "music",
      },
    ],
  },
];

function ServiceIcon({ name }: { name: ServiceIconName }) {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {name === "brush" && (
        <>
          <path d="m18.5 3.5 2 2L9 17l-4 1 1-4L18.5 3.5z" />
          <path d="M14.5 7.5 16.5 9.5" />
        </>
      )}
      {name === "bride" && (
        <>
          <path d="M4 17h16l-1.5-8.5-4 3.5L12 6l-2.5 6-4-3.5L4 17z" />
          <path d="M6 20h12" />
        </>
      )}
      {name === "manicure" && (
        <>
          <path d="M12 3c2.2 0 4 1.8 4 4v5a4 4 0 0 1-8 0V7c0-2.2 1.8-4 4-4z" />
          <path d="M9.5 16.5V21M14.5 16.5V21" />
        </>
      )}
      {name === "pedicure" && (
        <>
          <path d="M12 3.5C8.5 8 6.5 11 6.5 14a5.5 5.5 0 0 0 11 0c0-3-2-6-5.5-10.5z" />
          <path d="M10 15.5a2 2 0 0 0 2 2" />
        </>
      )}
      {name === "lotus" && (
        <>
          <path d="M12 5c2 2.8 2.6 5.4 2.6 7.8a2.6 2.6 0 0 1-5.2 0C9.4 10.4 10 7.8 12 5z" />
          <path d="M9.4 13.2C7 12.6 5.3 11 4.5 8.6c2.4.4 4.2 1.6 5.2 3.5" />
          <path d="M14.6 13.2c2.4-.6 4.1-2.2 4.9-4.6-2.4.4-4.2 1.6-5.2 3.5" />
          <path d="M5 18.5c2.2.8 4.6 1.2 7 1.2s4.8-.4 7-1.2" />
        </>
      )}
      {name === "rings" && (
        <>
          <circle cx="9.2" cy="14" r="4.8" />
          <circle cx="14.8" cy="14" r="4.8" />
          <path d="M10 5h4l1 2-3 2.2L9 7l1-2z" />
        </>
      )}
      {name === "crown" && (
        <>
          <path d="M12 3.5 15 9l5.5-2-2.2 10.5H5.7L3.5 7 9 9l3-5.5z" />
          <path d="M6.5 20.5h11" />
        </>
      )}
      {name === "camera" && (
        <>
          <path d="M4 8.5A2.5 2.5 0 0 1 6.5 6H9l1.3-2h3.4L15 6h2.5A2.5 2.5 0 0 1 20 8.5v9a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5v-9z" />
          <circle cx="12" cy="13" r="3.2" />
        </>
      )}
      {name === "cake" && (
        <>
          <path d="M12 4v3" />
          <rect x="5" y="10" width="14" height="10" rx="2" />
          <path d="M5 14.5c1.5 1 3 1 4.5 0s3-1 4.5 0 3 1 5 0" />
          <path d="M8 10V7.5h8V10" />
        </>
      )}
      {name === "sparkle" && (
        <path d="m12 3 2.1 5.6L20 10.5l-5.6 2.1L12 18.5l-2.1-5.9L4 10.5l5.9-1.9L12 3z" />
      )}
      {name === "arch" && (
        <>
          <path d="M6 20v-8a6 6 0 0 1 12 0v8" />
          <path d="M9.5 20v-7.5a2.5 2.5 0 0 1 5 0V20" />
          <path d="M4 20h16" />
        </>
      )}
      {name === "music" && (
        <>
          <path d="M9 18V6l11-2v12" />
          <circle cx="6.5" cy="18" r="2.5" />
          <circle cx="17.5" cy="16" r="2.5" />
        </>
      )}
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const [hoveredBeauty, setHoveredBeauty] = useState<Service | null>(null);
  const [hoveredEvent, setHoveredEvent] = useState<Service | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const itemRef = useRef<HTMLDivElement>(null);
  const pointerType = useRef("");
  const open = openPath === pathname;
  const menuOpen = menuPath === pathname;

  const isMobileViewport = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(max-width: 900px)").matches;

  const setOpen = (v: boolean | ((prev: boolean) => boolean)) =>
    setOpenPath((prev) =>
      (typeof v === "function" ? v(prev === pathname) : v) ? pathname : null,
    );
  const setMenuOpen = (v: boolean | ((prev: boolean) => boolean)) => {
    setMenuPath((prev) => {
      const next = typeof v === "function" ? v(prev === pathname) : v;
      if (!next) {
        setHoveredBeauty(null);
        setHoveredEvent(null);
      }
      return next ? pathname : null;
    });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (menuPath !== null) {
        setMenuPath(null);
        setHoveredBeauty(null);
        setHoveredEvent(null);
      }
      if (openPath !== null) {
        setOpenPath(null);
        toggleBtnRef.current?.focus();
      }
    };
    const onDown = (e: globalThis.PointerEvent) => {
      const target = e.target as Node;
      if (
        !isMobileViewport() &&
        itemRef.current &&
        !itemRef.current.contains(target)
      ) {
        setMenuPath(null);
        setHoveredBeauty(null);
        setHoveredEvent(null);
      }
      if (headerRef.current && !headerRef.current.contains(target)) {
        setOpenPath(null);
        setMenuPath(null);
        setHoveredBeauty(null);
        setHoveredEvent(null);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [menuPath, openPath]);

  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const prevOverflowY = html.style.overflowY;
    html.style.overflowY = "hidden";
    const mq = window.matchMedia("(min-width: 901px)");
    const onDesktop = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setOpenPath(null);
        setMenuPath(null);
      }
    };
    mq.addEventListener("change", onDesktop);
    return () => {
      html.style.overflowY = prevOverflowY;
      mq.removeEventListener("change", onDesktop);
    };
  }, [open]);

  const closeAll = () => {
    setOpen(false);
    setMenuOpen(false);
  };
  const hoverClose = (e: PointerEvent) => {
    if (e.pointerType === "mouse" && !isMobileViewport()) setMenuOpen(false);
  };
  const normalizedPath =
    pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  const active = (href: string) =>
    normalizedPath === href ? "active" : undefined;

  const isPrestationsActive =
    normalizedPath.startsWith("/prestations") ||
    normalizedPath === "/beaute" ||
    normalizedPath === "/evenementiel";

  return (
    <>
      <div
        aria-hidden="true"
        className={`pmenu-overlay${menuOpen || open ? " is-open" : ""}`}
        onClick={closeAll}
      />

      <header
        ref={headerRef}
        className="site-header"
        onPointerLeave={(e) =>
          e.pointerType === "mouse" && !isMobileViewport() && setMenuOpen(false)
        }
      >
        <Link
          href="/"
          className="brand"
          aria-label="Accueil L'Œil Org"
          onClick={closeAll}
          onPointerEnter={hoverClose}
        >
          <Image
            src="/mockup-logo.png"
            alt="L'Œil Org"
            width={207}
            height={98}
            priority
          />
        </Link>

        <button
          ref={toggleBtnRef}
          className="menu-toggle"
          type="button"
          aria-label="Menu principal"
          aria-expanded={open}
          aria-controls="site-nav-links"
          onClick={() => {
            if (open) {
              closeAll();
            } else {
              setOpen(true);
            }
          }}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          id="site-nav-links"
          className={open ? "nav-links is-open" : "nav-links"}
          aria-label="Principale"
        >
          <Link
            href="/"
            className={active("/")}
            onClick={closeAll}
            onPointerEnter={hoverClose}
          >
            Accueil
          </Link>
          <Link
            href="/agence"
            className={active("/agence")}
            onClick={closeAll}
            onPointerEnter={hoverClose}
          >
            L&apos;agence &amp; l&apos;institut
          </Link>

          {/* Prestations : méga-menu éditorial aligné sur la largeur du header */}
          <div
            ref={itemRef}
            className="prestations-nav-item pmenu-item"
            onPointerEnter={(e) =>
              e.pointerType === "mouse" &&
              !isMobileViewport() &&
              setMenuOpen(true)
            }
          >
            <button
              type="button"
              className={`prestations-btn${menuOpen || isPrestationsActive ? " active" : ""}`}
              aria-haspopup="true"
              aria-expanded={menuOpen}
              aria-controls={open ? "prestations-mobile-list" : "edmenu-prestations"}
              onPointerDown={(e) => {
                pointerType.current = e.pointerType;
              }}
              onClick={() => {
                if (pointerType.current === "mouse" && !isMobileViewport()) {
                  pointerType.current = "";
                  setMenuOpen(true);
                  return;
                }
                pointerType.current = "";
                setMenuOpen((v) => !v);
              }}
            >
              Prestations
              <svg
                className="prestations-chevron"
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M2.5 4.5 6 8l3.5-3.5" />
              </svg>
            </button>

            {menuOpen && (
              <div id="edmenu-prestations" className="edmenu">
                <div className="edmenu-panels">
                  {GROUPS.map((g) => {
                    const isBeauty = g.key === "beaute";
                    const hovered = isBeauty ? hoveredBeauty : hoveredEvent;
                    const setHovered = isBeauty
                      ? setHoveredBeauty
                      : setHoveredEvent;
                    const previewImg = hovered ? hovered.image : g.defaultImage;
                    const previewLabel = hovered
                      ? hovered.name
                      : g.defaultLabel;

                    return (
                      <section
                        key={g.key}
                        className="edmenu-panel"
                        onMouseLeave={() => setHovered(null)}
                      >
                        <div className="edmenu-visual">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={previewImg} alt={previewLabel} />
                          <span className="edmenu-visual-tag">
                            {previewLabel}
                          </span>
                        </div>

                        <div className="edmenu-content">
                          <span className="edmenu-kicker">{g.kicker}</span>
                          <h4>{g.title}</h4>
                          <p className="edmenu-lead">{g.lead}</p>

                          <div
                            className={`edmenu-list${!isBeauty ? " is-two-col" : ""}`}
                          >
                            {g.items.map((s) => (
                              <Link
                                key={s.slug}
                                href={`/prestations/${s.slug}`}
                                className="edmenu-item"
                                title={s.desc}
                                onMouseEnter={() => setHovered(s)}
                                onFocus={() => setHovered(s)}
                                onClick={closeAll}
                              >
                                <span className="edmenu-ico">
                                  <ServiceIcon name={s.icon} />
                                </span>
                                <span>{s.name}</span>
                              </Link>
                            ))}
                          </div>

                          <Link
                            href={g.href}
                            className="edmenu-panel-link"
                            onClick={closeAll}
                          >
                            {g.linkLabel} →
                          </Link>
                        </div>
                      </section>
                    );
                  })}
                </div>

                <div className="edmenu-foot">
                  <div className="edmenu-foot-inner">
                    <Link
                      href="/prestations"
                      className="edmenu-all-link"
                      onClick={closeAll}
                    >
                      Voir tout le catalogue (12 prestations) →
                    </Link>
                    <div className="edmenu-foot-wa">
                      <span>Un projet précis&nbsp;?</span>
                      <a
                        href="https://wa.me/2290146564301"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="edmenu-wa-btn"
                      >
                        <WhatsAppIcon size={14} />
                        <span>Écrire sur WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Version mobile du sous-menu (sous 900px) */}
            {menuOpen && (
              <div id="prestations-mobile-list" className="prestations-mobile">
                <Link
                  href="/prestations"
                  className="prestations-mobile-all"
                  onClick={closeAll}
                >
                  Voir tout le catalogue (12) →
                </Link>
                {GROUPS.map((g) => (
                  <div key={g.key}>
                    <p className="prestations-mobile-group">
                      <Link href={g.href} onClick={closeAll}>
                        {g.kicker} →
                      </Link>
                    </p>
                    {g.items.map((s) => (
                      <Link
                        key={s.slug}
                        href={`/prestations/${s.slug}`}
                        onClick={closeAll}
                      >
                        {s.name}
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/realisations"
            className={active("/realisations")}
            onClick={closeAll}
            onPointerEnter={hoverClose}
          >
            Galerie
          </Link>
          <Link
            href="/contact"
            className={active("/contact")}
            onClick={closeAll}
            onPointerEnter={hoverClose}
          >
            Contact
          </Link>
        </nav>

        <Link
          href="/reservation"
          className="header-cta"
          onClick={closeAll}
          onPointerEnter={hoverClose}
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="4" width="18" height="18" rx="3" />
            <path d="M16 2v4M8 2v4M3 10h18" />
          </svg>
          Prendre RDV
        </Link>
      </header>
    </>
  );
}
