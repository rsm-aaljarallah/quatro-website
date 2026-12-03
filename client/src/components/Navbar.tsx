/*
 * Navbar: a masthead bar in the Studio theme.
 * The wordmark centred, the page's sections on the left, the CV and the email on the right.
 * Under 72rem the sections fold into a panel behind a menu button.
 */

import { useState, useEffect } from "react";
import { Menu, X, FileText, FolderOpen } from "lucide-react";
import { Link, useLocation } from "wouter";
import CVModal from "./CVModal";

const navLinks = [
  { label: "Work", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Ventures", href: "#ventures" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks.map((l) => l.href.replace("#", ""));
      let current = "";
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 120) {
          current = sections[i];
          break;
        }
      }
      setActiveSection(current);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    const el = document.querySelector(href);
    setMobileOpen(false);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth" });
      history.replaceState(null, "", href);
    }
  };

  const isActive = (href: string) => location === "/" && activeSection === href.replace("#", "");

  const sectionLinks = (extra = "") =>
    navLinks.map((link) => (
      <a
        key={link.href}
        href={link.href}
        onClick={(e) => handleNavClick(e, link.href)}
        className={`nav__link ${extra}`}
        aria-current={isActive(link.href) ? "true" : undefined}
      >
        {link.label}
      </a>
    ));

  return (
    <header className="nav">
      <div className="container">
        <div className="nav__bar">
          <nav className="nav__links nav__links--start" aria-label="Sections">
            {sectionLinks()}
          </nav>

          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, "#hero")}
            className="nav__mark"
            aria-label="Abdullah Aljarallah, back to the top"
          >
            ajq8
          </a>

          <div className="nav__links nav__links--end">
            <Link href="/projects" className="nav__link nav__hide-s" aria-current={location.startsWith("/projects") ? "true" : undefined}>
              <FolderOpen size={15} aria-hidden="true" />
              Projects
            </Link>
            <button type="button" onClick={() => setCvModalOpen(true)} className="nav__link nav__hide-s">
              <FileText size={15} aria-hidden="true" />
              CV
            </button>
            <a href="mailto:mr.a.aljarallah@gmail.com" className="btn btn--primary btn--small crop">
              Hire me
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="nav__link nav__toggle"
              aria-expanded={mobileOpen}
              aria-controls="nav-panel"
              aria-label={mobileOpen ? "Close the menu" : "Open the menu"}
            >
              {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>

        <nav id="nav-panel" className="nav__panel" hidden={!mobileOpen} aria-label="Sections">
          {sectionLinks()}
          <Link href="/projects" className="nav__link" onClick={() => setMobileOpen(false)}>
            <FolderOpen size={15} aria-hidden="true" />
            Projects
          </Link>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              setCvModalOpen(true);
            }}
            className="nav__link"
          >
            <FileText size={15} aria-hidden="true" />
            View executive CV
          </button>
        </nav>
      </div>

      <CVModal isOpen={cvModalOpen} onClose={() => setCvModalOpen(false)} />
    </header>
  );
}
