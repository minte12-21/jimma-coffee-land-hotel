"use client";
import "./Footer.css";
import Link from "next/link";
import { useState } from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { useApp, API } from "../lib/ctx";
import { socials } from "../lib/socials";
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
export default function Footer() {
  const { t } = useApp();
  const [em, setEm] = useState("");
  const sub = async (e) => {
    e.preventDefault();
    try {
      await fetch(API + "/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: em }),
      });
      alert(t("subOk"));
      setEm("");
    } catch {
      alert("Error");
    }
  };
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <div className="footer-logo serif">
            <img src="/images/favicon-trimmed.png" alt="" />
            Coffee Land Hotel
          </div>
          <p className="footer-tag">{t("tag")}</p>
          <div className="footer-langlabel">{t("lang")}</div>
          <LangSwitch light />
        </div>
        <div>
          <h4>{t("quick")}</h4>
          <div className="footer-links">
            {links.map(([k, h]) => (
              <Link key={k} href={h}>
                {t(k)}
              </Link>
            ))}
          </div>
        </div>
        <div className="footer-info">
          <h4>{t("info")}</h4>
          <p>
            <FaPhoneAlt />
            +251 911 123 456
          </p>
          <p>
            <FaEnvelope />
            info@coffeelandhotel.com
          </p>
          <p>
            <FaMapMarkerAlt />
            Jimma, Ethiopia
          </p>
          <div className="footer-social">
            {socials.map(([I, u], i) => (
              <a key={i} href={u} target="_blank" rel="noreferrer">
                <I />
              </a>
            ))}
          </div>
        </div>
        <form onSubmit={sub}>
          <h4>{t("news")}</h4>
          <p className="footer-newsS">{t("newsS")}</p>
          <div className="footer-news">
            <input
              required
              type="email"
              className="inp"
              value={em}
              onChange={(e) => setEm(e.target.value)}
              placeholder={t("email")}
            />
            <button className="btn btn-gold">{t("subscribe")}</button>
          </div>
        </form>
      </div>
      <div className="footer-bottom">{t("rights")}</div>
    </footer>
  );
}
