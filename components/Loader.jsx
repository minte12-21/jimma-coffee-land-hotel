"use client";
import "./Loader.css";
import { useEffect, useState } from "react";
import { useApp } from "../lib/ctx";
export default function Loader() {
  const { t } = useApp();
  const [hide, setHide] = useState(false);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    document.documentElement.classList.add("lock");
    const done = () => {
      document.body.classList.add("ready");
      document.documentElement.classList.remove("lock");
      setHide(true);
      setTimeout(() => setGone(true), 800);
    };
    const min = new Promise((r) => setTimeout(r, 1900));
    const load = new Promise((r) =>
      document.readyState === "complete"
        ? r()
        : window.addEventListener("load", r, { once: true }),
    );
    Promise.all([min, load]).then(done);
  }, []);
  if (gone) return null;
  return (
    <div className={`loader ${hide ? "loader-hide" : ""}`}>
      <img className="loader-logo" src="/images/favicon-trimmed.png" alt="" />
      <h1 className="loader-title serif">Coffee Land Hotel</h1>
      <p className="loader-sub">{t("loading")}</p>
      <div className="loader-bar">
        <span />
      </div>
    </div>
  );
}
