"use client";
import "./Rooms.css";
import Link from "next/link";
import { useState } from "react";
import { useApp } from "../lib/ctx";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
const rooms = [
  ["std", 1200, "room1"],
  ["dlx", 1800, "room2"],
  ["exe", 2500, "room3"],
  ["r_fam", 2200, "room1"],
  ["r_twin", 1400, "room2"],
  ["r_dbl", 1500, "room3"],
  ["r_jr", 2000, "room1"],
  ["r_pres", 4500, "room2"],
];
const FIRST = 4;
export default function Rooms() {
  const { t } = useApp();
  const [all, setAll] = useState(false);
  const Card = ({ k, p, img }) => (
    <div className="card room">
      <div className="room-img">
        <img src={`/images/${img}.jpg`} alt={t(k)} />
      </div>
      <div className="room-body">
        <div>
          <h3>{t(k)}</h3>
          <p>
            {t("from")} {p.toLocaleString()} {t("night")}
          </p>
        </div>
        <Link href="/#booking" className="room-arrow" aria-label={t("book")}>
          →
        </Link>
      </div>
    </div>
  );
  return (
    <section id="rooms" className="rooms">
      <Reveal>
        <SectionHeading label="ourRooms" title="roomsT" sub="roomsS" />
      </Reveal>
      <div className="rooms-grid">
        {rooms.slice(0, FIRST).map(([k, p, img], i) => (
          <Reveal key={k} delay={i * 100}>
            <Card k={k} p={p} img={img} />
          </Reveal>
        ))}
      </div>
      <div className={`rooms-more-wrap ${all ? "open" : ""}`}>
        <div className="rooms-more-inner">
          <div className="rooms-grid rooms-grid-extra">
            {rooms.slice(FIRST).map(([k, p, img], i) => (
              <div
                key={k}
                className="room-slot"
                style={{ animationDelay: `${i * 120}ms` }}
              >
                <Card k={k} p={p} img={img} />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="rooms-more-btn">
        <button
          className={`btn btn-dark ${all ? "open-btn" : ""}`}
          onClick={() => setAll(!all)}
        >
          {all ? t("showLess") : t("viewRooms")} <span className="chev">▾</span>
        </button>
      </div>
    </section>
  );
}
