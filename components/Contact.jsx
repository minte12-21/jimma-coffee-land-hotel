"use client";
import "./Contact.css";
import { useState } from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { useApp, API } from "../lib/ctx";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import BookingForm from "./BookingForm";
// 👉 Later, replace this with the "src" value of your own Google Maps embed code
const MAP_EMBED ="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5025.069792156752!2d36.83076511152869!3d7.6666648923180984!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x17adb882f6e6a777%3A0x9a7d39ed0eaf6e30!2sCoffee%20Land%20Hotel!5e1!3m2!1sen!2set!4v1794578225170!5m2!1sen!2set";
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
                +251 96 080 0960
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
