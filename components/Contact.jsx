"use client";
import "./Contact.css";
import { useState } from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { useApp, API } from "../lib/ctx";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import BookingForm from "./BookingForm";
// 👉 Later, replace this with the "src" value of your own Google Maps embed code
const MAP_EMBED =
  "https://www.google.com/maps?q=Jimma,+Ethiopia&z=14&output=embed";
export default function Contact() {
  const { t } = useApp();
  const [ct, setCt] = useState({ name: "", email: "", message: "" });
  const send = async (e) => {
    e.preventDefault();
    try {
      await fetch(API + "/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(ct),
      });
      alert(t("sent"));
      setCt({ name: "", email: "", message: "" });
    } catch {
      alert("Error");
    }
  };
  return (
    <section id="contact" className="contact">
      <div className="contact-inner">
        <Reveal>
          <SectionHeading label="contactUs" title="touch" sub="touchS" />
        </Reveal>
        <Reveal dir="zoom">
          <BookingForm />
        </Reveal>
        <div className="contact-grid">
          <Reveal dir="left">
            <div className="contact-info">
              <img className="contact-img" src="/images/building.jpg" alt="" />
              <div className="contact-item">
                <span className="contact-ic">
                  <FaPhoneAlt />
                </span>
                +251 911 123 456
              </div>
              <div className="contact-item">
                <span className="contact-ic">
                  <FaEnvelope />
                </span>
                info@coffeelandhotel.com
              </div>
              <div className="contact-item">
                <span className="contact-ic">
                  <FaMapMarkerAlt />
                </span>
                Jimma, Ethiopia
              </div>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <form onSubmit={send} className="contact-form">
              <input
                required
                className="inp"
                placeholder={t("name")}
                value={ct.name}
                onChange={(e) => setCt({ ...ct, name: e.target.value })}
              />
              <input
                required
                type="email"
                className="inp"
                placeholder={t("email")}
                value={ct.email}
                onChange={(e) => setCt({ ...ct, email: e.target.value })}
              />
              <textarea
                required
                rows={4}
                className="inp"
                placeholder={t("msg")}
                value={ct.message}
                onChange={(e) => setCt({ ...ct, message: e.target.value })}
              />
              <button className="btn btn-gold">{t("send")} →</button>
            </form>
          </Reveal>
          <Reveal dir="right" delay={300}>
            <iframe
              title="map"
              className="contact-map"
              src={MAP_EMBED}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
