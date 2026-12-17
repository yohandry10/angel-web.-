import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  CloudCog,
  Code2,
  Database,
  Globe2,
  Headset,
  Menu,
  UsersRound,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { preloadContactModal } from "@/lib/contact-loader";
import { ERP_LOGIN_URL } from "@/lib/erp-access";
import "./NextelcoHero.css";
import "./CorporateNavigation.css";

const SERVICES = [
  { name: "DEVOPS", detail: "Cloud, CI/CD y automatización.", icon: CloudCog, href: "#stack" },
  { name: "ERP", detail: "Toda tu operación, conectada.", icon: Database, href: "/erp" },
  { name: "CRM", detail: "Clientes, ventas y oportunidades.", icon: UsersRound, href: "#producto" },
  {
    name: "WEB",
    detail: "Experiencias rápidas que convierten.",
    icon: Globe2,
    href: "/portafolio-web",
  },
  { name: "SISTEMAS", detail: "Software a la medida de tu negocio.", icon: Code2, href: "#stack" },
  {
    name: "SOPORTE",
    detail: "Contigo, antes y después del deploy.",
    icon: Headset,
    href: "#contacto",
  },
];

// An independent ERP presentation preview must never point at a missing academy route.
const hasAcademy = Object.keys(import.meta.glob("../routes/cursos.index.tsx")).length > 0;

export function NextelcoHomeNav({ onContact }: { onContact: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);
  const companyRef = useRef<HTMLDivElement>(null);
  const companyToggle = useRef<HTMLButtonElement>(null);
  const menuToggle = useRef<HTMLButtonElement>(null);
  const closeMobile = () => setMenuOpen(false);

  useEffect(() => {
    if (!companyOpen) return;
    const outside = (event: PointerEvent) => {
      if (!companyRef.current?.contains(event.target as Node)) setCompanyOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [companyOpen]);

  return (
    <header
      className="reference-nav corporate-nav-priority"
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        if (companyOpen) {
          setCompanyOpen(false);
          companyToggle.current?.focus();
        } else if (menuOpen) {
          closeMobile();
          menuToggle.current?.focus();
        }
      }}
    >
      <div className="reference-nav-inner">
        <a
          className="reference-nav-logo"
          href="#inicio"
          aria-label="NEXTELCO — inicio"
          onClick={closeMobile}
        >
          <BrandLogo />
        </a>
        <nav className="reference-nav-links" aria-label="Principal">
          <a href="#stack">Servicios</a>
          <Link to="/erp">ERP</Link>
          <Link to="/portafolio-web">Portafolio web</Link>
          {hasAcademy && <a href="/cursos">Cursos</a>}
          <div
            className="corporate-nav-company"
            ref={companyRef}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node)) setCompanyOpen(false);
            }}
          >
            <button
              type="button"
              ref={companyToggle}
              aria-controls="corporate-company-nav"
              aria-expanded={companyOpen}
              onClick={() => setCompanyOpen(!companyOpen)}
            >
              Conócenos <ChevronDown size={14} aria-hidden />
            </button>
            <div
              id="corporate-company-nav"
              className="corporate-nav-disclosure"
              hidden={!companyOpen}
            >
              <Link to="/experiencia" onClick={() => setCompanyOpen(false)}>
                Experiencia
              </Link>
              <a href="#proceso" onClick={() => setCompanyOpen(false)}>
                Proceso de trabajo
              </a>
              <a href="#bio" onClick={() => setCompanyOpen(false)}>
                Equipo
              </a>
            </div>
          </div>
        </nav>
        <div className="corporate-nav-utilities" aria-label="Acciones">
          <a className="corporate-nav-login" href={ERP_LOGIN_URL}>
            Acceder al ERP <ArrowUpRight size={14} aria-hidden />
          </a>
          <button
            type="button"
            className="corporate-nav-contact"
            onClick={onContact}
            onPointerEnter={preloadContactModal}
            onFocus={preloadContactModal}
          >
            Conversemos <ArrowUpRight size={15} aria-hidden />
          </button>
        </div>
        <button
          className="reference-menu-toggle"
          type="button"
          ref={menuToggle}
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
          aria-controls="home-navigation"
          onClick={() => {
            setCompanyOpen(false);
            setMenuOpen(!menuOpen);
          }}
        >
          {menuOpen ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
        </button>
      </div>
      <nav
        className="reference-mobile-nav corporate-nav-mobile"
        id="home-navigation"
        aria-label="Navegación móvil"
        hidden={!menuOpen}
      >
        <div className="corporate-nav-mobile-main">
          <p>Soluciones</p>
          <a href="#stack" onClick={closeMobile}>
            Servicios <ArrowUpRight size={16} aria-hidden />
          </a>
          <Link to="/erp" onClick={closeMobile}>
            NEXTELCO ERP <ArrowUpRight size={16} aria-hidden />
          </Link>
          <Link to="/portafolio-web" onClick={closeMobile}>
            Portafolio web <ArrowUpRight size={16} aria-hidden />
          </Link>
          {hasAcademy && (
            <a href="/cursos" onClick={closeMobile}>
              Cursos <ArrowUpRight size={16} aria-hidden />
            </a>
          )}
        </div>
        <div className="corporate-nav-mobile-utilities">
          <button
            type="button"
            className="corporate-nav-contact"
            onClick={() => {
              closeMobile();
              onContact();
            }}
          >
            Conversemos <ArrowUpRight size={18} aria-hidden />
          </button>
          <a href={ERP_LOGIN_URL} onClick={closeMobile}>
            Acceder al ERP <ArrowUpRight size={18} aria-hidden />
          </a>
        </div>
        <div className="corporate-nav-mobile-company">
          <p>Sobre NEXTELCO</p>
          <Link to="/experiencia" onClick={closeMobile}>
            Experiencia
          </Link>
          <a href="#proceso" onClick={closeMobile}>
            Proceso de trabajo
          </a>
          <a href="#bio" onClick={closeMobile}>
            Equipo
          </a>
        </div>
      </nav>
    </header>
  );
}

export function NextelcoHero({ onContact }: { onContact: () => void }) {
  return (
    <section id="inicio" className="corporate-hero reference-hero" aria-labelledby="hero-heading">
      <div className="reference-scene">
        <picture className="reference-scene-picture">
          <source
            media="(min-width: 1800px)"
            srcSet="/media/hero/nextelco-reveal-wide.webp"
            width="1774"
            height="887"
          />
          <img
            className="reference-scene-image"
            src="/media/hero/nextelco-reveal.webp"
            alt="Una mano levanta una campana negra y revela una laptop sobre una bandeja, sostenida por otra mano e iluminada en azul."
            width="1536"
            height="1024"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
        <div className="reference-laptop-screen" data-ui>
          <div className="laptop-topbar">
            <BrandLogo />
            <div className="laptop-nav" aria-hidden="true">
              <span>INICIO</span>
              <span>SERVICIOS</span>
              <span>NOSOTROS</span>
              <span className="laptop-contact">HABLEMOS</span>
            </div>
          </div>
          <div className="laptop-intro">
            {/* prettier-ignore */}
            <span className="laptop-eyebrow">TECNOLOGÍA QUE IMPULSA{/* taste-skill-ignore: exact label from the user's reference composition. */}</span>
            <p>
              De tu idea a<br />
              <strong>una gran solución.</strong>
            </p>
            <span>Construimos, conectamos y escalamos tu negocio.</span>
          </div>
          <div className="laptop-services" aria-label="Nuestros servicios">
            {SERVICES.map(({ name, detail, icon: Icon, href }, index) => (
              <a
                key={name}
                href={href}
                className="laptop-service"
                aria-label={`${name}: ${detail}`}
              >
                <Icon aria-hidden="true" />
                <div>
                  <span className="laptop-service-number">0{index + 1}</span>
                  <strong>{name}</strong>
                  <p>{detail}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="reference-copy">
        <p className="reference-kicker">De tu idea a</p>
        <h1 id="hero-heading">
          <span>Potentes</span>
          <span>
            sistemas.<span className="sr-only"> ERP y software a medida en Perú</span>
          </span>
        </h1>
        <p className="reference-description">
          Desarrollamos soluciones digitales
          <br className="reference-desktop-break" /> que impulsan tu negocio.
        </p>
        <button
          className="reference-project-button"
          type="button"
          onClick={onContact}
          onPointerEnter={preloadContactModal}
          onFocus={preloadContactModal}
        >
          Hablemos de tu proyecto <ArrowUpRight size={19} aria-hidden="true" />
        </button>
        <a className="reference-explore" href="#stack">
          Explorar nuestros servicios <ArrowUpRight size={17} aria-hidden="true" />
        </a>
        <svg
          className="reference-arrow"
          width="170"
          height="190"
          viewBox="0 0 170 190"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M160 178C121 187 67 157 78 122C87 95 120 108 109 128C95 151 48 142 29 112C12 85 12 47 39 9M15 17L42 5L38 36"
            stroke="currentColor"
            strokeWidth="3.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </section>
  );
}
