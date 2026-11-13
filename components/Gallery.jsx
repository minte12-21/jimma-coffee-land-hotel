"use client";
import "./Gallery.css";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
const imgs = ["hero", "room1", "room2", "room3"];
export default function Gallery() {
  return (
    <section id="gallery" className="gallery">
      <Reveal>
        <SectionHeading label="gallery" title="gallery" />
      </Reveal>
      <div className="gallery-grid">
        {imgs.map((i, n) => (
          <Reveal key={i} dir="zoom" delay={n * 100}>
            <div className="g-item">
              <img src={`/images/${i}.jpg`} alt="" />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
