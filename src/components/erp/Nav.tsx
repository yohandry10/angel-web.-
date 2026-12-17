import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { DEMO_WA_URL } from "@/lib/erp-contact";
import { ERP_LOGIN_URL } from "@/lib/erp-access";
import { BrandLogo } from "@/components/BrandLogo";
import "./ProductNavigation.css";
import "../CorporateNavigation.css";

export function ErpLogo({
  withWordmark = true,
  className = "",
}: {
  size?: number;
  withWordmark?: boolean;
  className?: string;
}) {
  return (
    <div className={`erp-product-logo ${className}`}>
      <BrandLogo />
      {withWordmark && <span>ERP</span>}
    </div>
  );
}

export default function Nav({
  theme,
  onThemeChange,
}: {
  theme: "dark" | "light";
  onThemeChange: (theme: "dark" | "light") => void;
}) {
  const [open, setOpen] = useState(false);
  const menuToggle = useRef<HTMLButtonElement>(null);
  const links = [
    { label: "Producto", href: "#producto" },
    { label: "Cómo funciona", href: "#arquitectura" },
    { label: "Módulos", href: "#modulos" },
    { label: "Casos de uso", href: "#clientes" },
    { label: "Preguntas", href: "#faq" },
  ];
  return (
    <header
      className="erp-product-nav erp-nav-priority"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          menuToggle.current?.focus();
        }
      }}
    >
      <div className="erp-product-nav-inner">
        <Link to="/" className="erp-home-link" aria-label="NEXTELCO — volver al inicio">
          <ArrowLeft className="erp-back-icon" size={20} aria-hidden="true" />
          <ErpLogo />
        </Link>
        <nav className="erp-product-links" aria-label="Principal ERP">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="erp-product-nav-actions">
          <button
            className="erp-icon-button"
            type="button"
            aria-label={`Cambiar a tema ${theme === "dark" ? "claro" : "oscuro"}`}
            onClick={() => onThemeChange(theme === "dark" ? "light" : "dark")}
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a
            className="erp-nav-review-demo"
            href={DEMO_WA_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Solicitar demo
          </a>
          <a className="erp-nav-demo" href={ERP_LOGIN_URL}>
            Acceder al ERP <ArrowUpRight size={14} aria-hidden />
          </a>
          <button
            ref={menuToggle}
            className="erp-icon-button erp-menu-button"
            type="button"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            aria-controls="erp-mobile-nav"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
      {open && (
        <nav
          id="erp-mobile-nav"
          className="erp-product-mobile-nav"
          aria-label="Navegación móvil ERP"
        >
          <div className="erp-nav-mobile-sections">
            <p>Explorar ERP</p>
            {links.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            ))}
          </div>
          <div className="erp-nav-mobile-actions">
            <a className="erp-nav-mobile-login" href={ERP_LOGIN_URL} onClick={() => setOpen(false)}>
              Acceder al ERP <ArrowUpRight size={16} aria-hidden />
            </a>
            <a
              href={DEMO_WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
            >
              Solicitar una demo <ArrowUpRight size={16} aria-hidden />
            </a>
          </div>
          <Link to="/" onClick={() => setOpen(false)}>
            Sitio corporativo
          </Link>
          <button
            type="button"
            className="erp-mobile-theme"
            onClick={() => onThemeChange(theme === "dark" ? "light" : "dark")}
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            Cambiar a tema {theme === "dark" ? "claro" : "oscuro"}
          </button>
        </nav>
      )}
    </header>
  );
}
