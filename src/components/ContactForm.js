"use client";

import { useState } from "react";
import { SITE_CONFIG } from "@/lib/site";

const PROJECT_TYPES = [
  "Web Application / Website",
  "E-Commerce Platform",
  "Mobile App (React Native / Expo)",
  "Inventory / Billing / POS Software",
  "Creative Campaign / Poster Design",
  "Collaboration / Partnership",
];

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    type: "",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle | sent
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.type || !form.message.trim()) {
      setError("Please fill out all required fields marked with *.");
      return;
    }
    setStatus("sent");
  };

  const emailSubject = encodeURIComponent(
    `Portfolio Inquiry: ${form.type || "Project"} — ${form.name}`
  );
  const emailBody = encodeURIComponent(
    `Hi Chirag,\n\nName: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone || "N/A"}\nProject Type: ${form.type}\n\nMessage:\n${form.message}`
  );
  const whatsappText = encodeURIComponent(
    `Hi Chirag! I'm ${form.name} (${form.email}). Interested in: ${form.type}. ${form.message}`
  );

  if (status === "sent") {
    return (
      <div className="border-2 border-[#111111] bg-[#f6f4f0] p-6 space-y-4">
        <div className="inline-block bg-[#dc1e26] text-white px-3 py-1 text-xs font-black tracking-widest uppercase">
          INQUIRY READY ✓
        </div>
        <h3 className="text-2xl font-black uppercase tracking-tight">
          Thanks, {form.name}!
        </h3>
        <p className="text-sm font-medium text-[#2a2a2a] leading-relaxed">
          Your project brief is ready. Choose your preferred channel below to
          send it directly to Chirag Rane for the fastest reply.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href={`mailto:${SITE_CONFIG.email}?subject=${emailSubject}&body=${emailBody}`}
            className="brutal-btn-red text-xs sm:text-sm"
          >
            [ SEND VIA EMAIL → ]
          </a>
          <a
            href={`${SITE_CONFIG.whatsappHref}?text=${whatsappText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="brutal-btn-outline text-xs sm:text-sm"
          >
            [ SEND ON WHATSAPP ↗ ]
          </a>
        </div>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setForm({ name: "", email: "", phone: "", type: "", message: "" });
          }}
          className="text-xs font-extrabold uppercase tracking-wider text-[#444] underline hover:text-[#dc1e26] cursor-pointer pt-2"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <label className="block">
          <span className="sr-only">Your Name (required)</span>
          <input
            type="text"
            name="name"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="Your Name *"
            className="w-full bg-[#f5f3ef] border-[1.5px] border-[#1a1a1a] px-3.5 py-2.5 text-sm font-semibold placeholder:text-[#4a4a4a] focus:outline-none focus:border-[#dc1e26] focus:bg-white transition-colors"
          />
        </label>
        <label className="block">
          <span className="sr-only">Email Address (required)</span>
          <input
            type="email"
            name="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="Email Address *"
            className="w-full bg-[#f5f3ef] border-[1.5px] border-[#1a1a1a] px-3.5 py-2.5 text-sm font-semibold placeholder:text-[#4a4a4a] focus:outline-none focus:border-[#dc1e26] focus:bg-white transition-colors"
          />
        </label>
        <label className="block">
          <span className="sr-only">Phone Number</span>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Phone Number"
            className="w-full bg-[#f5f3ef] border-[1.5px] border-[#1a1a1a] px-3.5 py-2.5 text-sm font-semibold placeholder:text-[#4a4a4a] focus:outline-none focus:border-[#dc1e26] focus:bg-white transition-colors"
          />
        </label>
        <label className="block">
          <span className="sr-only">Project Type (required)</span>
          <select
            name="type"
            required
            value={form.type}
            onChange={handleChange}
            className="w-full bg-[#f5f3ef] border-[1.5px] border-[#1a1a1a] px-3.5 py-2.5 text-sm font-semibold text-[#111111] focus:outline-none focus:border-[#dc1e26] focus:bg-white transition-colors"
          >
            <option value="">Project Type *</option>
            {PROJECT_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="block">
        <span className="sr-only">Tell me about your project or idea (required)</span>
        <textarea
          name="message"
          rows={5}
          required
          value={form.message}
          onChange={handleChange}
          placeholder="Tell me about your project or idea... *"
          className="w-full bg-[#f5f3ef] border-[1.5px] border-[#1a1a1a] px-3.5 py-3 text-sm font-semibold placeholder:text-[#4a4a4a] focus:outline-none focus:border-[#dc1e26] focus:bg-white transition-colors resize-y"
        />
      </label>

      {error && (
        <p role="alert" className="text-xs font-extrabold text-[#dc1e26]">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="w-full brutal-btn-red py-3 text-sm sm:text-[15px] cursor-pointer"
      >
        [ SEND MESSAGE → ]
      </button>
    </form>
  );
}
