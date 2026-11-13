"use client";
import "./Features.css";
import { FaBed, FaUtensils, FaWifi, FaCar, FaHeadset } from "react-icons/fa";
import { useApp } from "../lib/ctx";
import Reveal from "./Reveal";
const feats = [
  [FaBed, "f1"],
  [FaUtensils, "f2"],
  [FaWifi, "f3"],
  [FaCar, "f4"],
  [FaHeadset, "f5"],
];
export default function Features() {
  const { t } = useApp();
  return (
    <Reveal className="features-wrap">
      <div className="features">
        {feats.map(([I, k]) => (
          <div key={k} className="feature">
            <span className="feature-ic">
              <I />
            </span>
            <span>{t(k)}</span>
          </div>
        ))}
      </div>
    </Reveal>
  );
}
