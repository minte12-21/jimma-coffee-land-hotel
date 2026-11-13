"use client";

import "./Hero.css";
import Link from "next/link";
import { useApp } from "../lib/ctx";

export default function Hero() {
  const { t } = useApp();

  return (
    <section id="home" className="hero">
      {/* Background Image Layer */}
      <div className="hero-bg" />
      
      {/* Content Layer */}
      <div className="hero-inner">
        <p className="hero-welcome">{t("welcome")}</p>
        
        <h1 className="hero-title serif">
          {t("h1")}
          <br />
          <span>{t("h2")}</span>
        </h1>
        
        <p className="hero-sub">{t("heroSub")}</p>
        
        <div className="hero-btns">
          <Link href="/#booking" className="btn btn-gold">
            {t("bookStay")} →
          </Link>
          <Link href="#rooms" className="btn hero-outline">
            {t("explore")} ▾
          </Link>
        </div>
      </div>

      {/* Scroll Indicator */}
      <Link href="#rooms" className="hero-scroll" aria-label="scroll down">
        <span />
      </Link>
    </section>
  );
}