"use client";
import "./About.css";
import { useApp } from "../lib/ctx";
import Reveal from "./Reveal";
export default function About() {
  const { t } = useApp();
  return (
    <section id="about" className="about">
      <div className="about-bg" />
      <Reveal dir="zoom" className="about-wrap">
        <div className="about-frame">
          <span className="corner tl" />
          <span className="corner tr" />
          <span className="corner bl" />
          <span className="corner br" />
          <img
            className="about-icon"
            src="/images/favicon-trimmed.png"
            alt=""
          />
          <h2 className="serif">{t("aboutT")}</h2>
          <div className="about-line" />
          <p>{t("aboutS")}</p>
        </div>
      </Reveal>
    </section>
  );
}
