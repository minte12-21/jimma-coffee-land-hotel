"use client";
import "./MenuHero.css";
import { useApp } from "../lib/ctx";
export default function MenuHero() {
  const { t } = useApp();
  return (
    <section
      className="mhero"
      style={{
        backgroundImage:
          "linear-gradient(rgba(20,10,5,.2),rgba(20,10,5,.45)),url(/images/menu-hero.jpg)",
      }}
    >
      <div>
        <h1 className="serif">{t("menuT")}</h1>
        <p>{t("menuS")}</p>
      </div>
    </section>
  );
}
