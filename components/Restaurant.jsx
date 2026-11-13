"use client";
import "./Restaurant.css";
import Link from "next/link";
import { useApp } from "../lib/ctx";
import Reveal from "./Reveal";
export default function Restaurant() {
  const { t } = useApp();
  return (
    <section
      id="restaurant"
      className="resto"
      style={{
        backgroundImage:
          "linear-gradient(90deg,#3b1f12 35%,rgba(59,31,18,.2)),url(/images/food.jpg)",
      }}
    >
      <div className="resto-inner">
        <Reveal dir="left">
          <p className="resto-label serif">{t("ourRest")}</p>
          <h2 className="serif">{t("restT")}</h2>
          <p className="resto-sub">{t("restS")}</p>
          <Link href="/menu" className="btn btn-gold">
            {t("viewMenu")} →
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
