"use client";
import "./BookingForm.css";
import { useState } from "react";
import { FaCalendarAlt, FaUsers, FaPhoneAlt } from "react-icons/fa";
import { useApp, API } from "../lib/ctx";
export default function BookingForm() {
  const { t } = useApp();
  const [bk, setBk] = useState({ checkIn: "", checkOut: "", guests: "1" });
  const today = new Date().toISOString().split("T")[0];
  const step = (d) =>
    setBk((b) => ({
      ...b,
      guests: String(Math.min(20, Math.max(1, (parseInt(b.guests) || 1) + d))),
    }));
  const submit = async (e) => {
    e.preventDefault();
    try {
      await fetch(API + "/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...bk, guests: parseInt(bk.guests) || 1 }),
      });
      alert(t("booked"));
      setBk({ checkIn: "", checkOut: "", guests: "1" });
    } catch {
      alert("Error");
    }
  };
  return (
    <div id="booking" className="book">
      <div className="book-side">
        <div className="book-glow" />
        <h3 className="serif">{t("bookTitle")}</h3>
        <p>{t("bookSub")}</p>
        <a href="tel:+251911123456" className="book-call">
          <FaPhoneAlt />
          +251 96 080 0960
        </a>
      </div>
      <form className="book-form" onSubmit={submit}>
        <label className="book-field">
          <span>
            <FaCalendarAlt />
            {t("checkIn")}
          </span>
          <input
            required
            type="date"
            min={today}
            value={bk.checkIn}
            onChange={(e) => setBk({ ...bk, checkIn: e.target.value })}
          />
        </label>
        <label className="book-field">
          <span>
            <FaCalendarAlt />
            {t("checkOut")}
          </span>
          <input
            required
            type="date"
            min={bk.checkIn || today}
            value={bk.checkOut}
            onChange={(e) => setBk({ ...bk, checkOut: e.target.value })}
          />
        </label>
        <div className="book-field book-wide">
          <span>
            <FaUsers />
            {t("guests")}
          </span>
          <div className="book-guests">
            <button type="button" onClick={() => step(-1)}>
              −
            </button>
            <input
              required
              type="number"
              min="1"
              max="20"
              inputMode="numeric"
              value={bk.guests}
              onChange={(e) => setBk({ ...bk, guests: e.target.value })}
            />
            <button type="button" onClick={() => step(1)}>
              +
            </button>
          </div>
        </div>
        <button className="btn btn-gold book-submit">{t("reserve")} →</button>
      </form>
    </div>
  );
}
