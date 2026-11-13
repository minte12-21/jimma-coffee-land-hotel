"use client";
import "./Navbar.css";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FaPhoneAlt, FaMoon, FaSun } from "react-icons/fa";
import { useApp } from "../lib/ctx";
import LangSwitch from "./LangSwitch";
const links = [
  ["home", "/"],
  ["rooms", "/#rooms"],
  ["restaurant", "/#restaurant"],
  ["menu", "/menu"],
  ["gallery", "/#gallery"],
  ["about", "/#about"],
  ["contact", "/#contact"],
];
const PHONE = "+251 96 080 0960";
export default function Navbar({ active = "home" }) {
  const { t, dark, setDark } = useApp();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  // lock page scroll on <html> (NOT body) so the sticky nav stays in place
  useEffect(() => {
    if (!open) return;
    document.documentElement.classList.add("lock");
    return () => document.documentElement.classList.remove("lock");
  }, [open]);
  const close = () => setOpen(false);
  const Theme = (
    <button
      aria-label="theme"
      className="theme-btn"
      onClick={() => setDark(!dark)}
    >
      {dark ? <FaSun /> : <FaMoon />}
    </button>
  );
  return (
    <header className={`nav-wrap ${scrolled ? "scrolled" : ""}`}>
      <nav className="nav">
        <Link href="/" className="nav-logo serif" onClick={close}>
          <img src="/images/favicon-trimmed.png" alt="" />
          <span>
            Coffee Land
            <br />
            Hotel
          </span>
        </Link>
        <div className="nav-links">
          {links.map(([k, h]) => (
            <Link key={k} href={h} className={active === k ? "active" : ""}>
              {t(k)}
            </Link>
          ))}
        </div>
        <div className="nav-right">
          <a href="tel:+251 96 080 0960" className="nav-phone">
            <FaPhoneAlt />
            {PHONE}
          </a>
          <LangSwitch />
          {Theme}
          <Link href="/#booking" className="btn btn-gold">
            {t("book")} →
          </Link>
        </div>
        <button
          className={`nav-burger ${open ? "open" : ""}`}
          aria-label="menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>
      <div className={`nav-panel ${open ? "open" : ""}`}>
        <div className="panel-inner">
          {links.map(([k, h], i) => (
            <Link
              key={k}
              href={h}
              onClick={close}
              className={`panel-link ${active === k ? "active" : ""}`}
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              {t(k)}
            </Link>
          ))}
          <div className="panel-row">
            <a href="tel:+251911123456" className="nav-phone">
              <FaPhoneAlt />
              {PHONE}
            </a>
            <LangSwitch />
            {Theme}
          </div>
          <Link
            href="/#booking"
            onClick={close}
            className="btn btn-gold panel-book"
          >
            {t("book")} →
          </Link>
        </div>
      </div>
    </header>
  );
}
