"use client";

import { useState } from "react";
import { business, categories, packages, washroomPrices, acPrices, vizagAreas, waLink } from "@/lib/data";
import WhatsAppIcon from "./WhatsAppIcon";

const serviceOptions: { group: string; options: string[] }[] = [
  {
    group: "House deep cleaning",
    options: packages.map((p) => `${p.title} – ₹${p.price.toLocaleString("en-IN")}`),
  },
  { group: "Washroom", options: washroomPrices.map((p) => `${p.name} – ${p.price}`) },
  { group: "AC services", options: acPrices.map((p) => `${p.name} – ${p.price}`) },
  ...categories
    .filter((c) => c.id !== "ac")
    .map((c) => ({ group: c.title, options: c.items })),
];

const slots = ["Morning (8 AM – 12 PM)", "Afternoon (12 – 4 PM)", "Evening (4 – 8 PM)", "Any time"];

export default function BookingForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
    area: "",
    date: "",
    slot: slots[0],
    notes: "",
  });
  const [error, setError] = useState("");

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const today = new Date().toISOString().split("T")[0];

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.service || !form.area.trim()) {
      setError("Please fill your name, service and area.");
      return;
    }
    if (form.phone && !/^[6-9]\d{9}$/.test(form.phone.replace(/\D/g, "").slice(-10))) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }
    setError("");
    const lines = [
      "Hi Lakshmi Home Care 👋 I'd like to book a service.",
      " ",
      `*Name:* ${form.name.trim()}`,
      form.phone && `*Phone:* ${form.phone.trim()}`,
      `*Service:* ${form.service}`,
      `*Area:* ${form.area.trim()}, Vizag`,
      form.date && `*Date:* ${new Date(form.date + "T00:00").toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" })}`,
      `*Time:* ${form.slot}`,
      form.notes.trim() && `*Notes:* ${form.notes.trim()}`,
    ].filter(Boolean);
    window.open(waLink(lines.join("\n")), "_blank", "noopener");
  }

  return (
    <form className="booking-form" onSubmit={submit} noValidate>
      <div className="field-row">
        <label>
          <span>Your name *</span>
          <input value={form.name} onChange={set("name")} placeholder="e.g. Ravi Kumar" autoComplete="name" />
        </label>
        <label>
          <span>Mobile number</span>
          <input value={form.phone} onChange={set("phone")} placeholder="10-digit number" inputMode="tel" autoComplete="tel" />
        </label>
      </div>

      <label>
        <span>Service *</span>
        <select value={form.service} onChange={set("service")}>
          <option value="">Choose a service…</option>
          {serviceOptions.map((g) => (
            <optgroup key={g.group} label={g.group}>
              {g.options.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </label>

      <div className="field-row">
        <label>
          <span>Area in Vizag *</span>
          <input value={form.area} onChange={set("area")} placeholder="e.g. MVP Colony" list="vizag-areas" />
          <datalist id="vizag-areas">
            {vizagAreas.map((a) => (
              <option key={a} value={a} />
            ))}
          </datalist>
        </label>
        <label>
          <span>Preferred date</span>
          <input type="date" min={today} value={form.date} onChange={set("date")} />
        </label>
      </div>

      <label>
        <span>Preferred time</span>
        <div className="slot-group" role="radiogroup">
          {slots.map((s) => (
            <button
              type="button"
              key={s}
              role="radio"
              aria-checked={form.slot === s}
              className={form.slot === s ? "slot active" : "slot"}
              onClick={() => setForm({ ...form, slot: s })}
            >
              {s}
            </button>
          ))}
        </div>
      </label>

      <label>
        <span>Address / notes (optional)</span>
        <textarea rows={3} value={form.notes} onChange={set("notes")} placeholder="Flat no., landmark, number of ACs, anything we should know…" />
      </label>

      {error && <p className="form-error" role="alert">{error}</p>}

      <button type="submit" className="btn btn-wa btn-lg btn-block">
        <WhatsAppIcon size={22} /> Send booking on WhatsApp
      </button>
      <p className="form-hint">
        Opens WhatsApp with your details filled in. Just press send. Prefer to call?{" "}
        <a href={`tel:+91${business.phone}`}>{business.phoneDisplay}</a>
      </p>
    </form>
  );
}
