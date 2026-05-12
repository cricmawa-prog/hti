"use client";
import { useState, FormEvent } from "react";

const COURSES = [
  "Basic Stock Market Course",
  "Technical Analysis Training",
  "Intraday Trading Course",
  "Options Trading Course",
  "Fundamental Analysis",
  "Risk & Money Management",
  "NISM Certification Prep",
];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <div className="contact-form">
      <h3>Send an Enquiry</h3>
      <form onSubmit={handleSubmit} noValidate aria-label="Course enquiry form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="cf-name">Full Name</label>
            <input
              id="cf-name"
              name="name"
              type="text"
              placeholder="Your name"
              required
              autoComplete="name"
            />
          </div>
          <div className="form-group">
            <label htmlFor="cf-phone">Phone Number</label>
            <input
              id="cf-phone"
              name="phone"
              type="tel"
              placeholder="+91 XXXXX XXXXX"
              required
              autoComplete="tel"
            />
          </div>
        </div>
        <div className="form-group">
          <label htmlFor="cf-email">Email Address</label>
          <input
            id="cf-email"
            name="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
          />
        </div>
        <div className="form-group">
          <label htmlFor="cf-course">Course Interest</label>
          <select id="cf-course" name="course" required>
            <option value="">Select a course…</option>
            {COURSES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="cf-message">Message (optional)</label>
          <textarea
            id="cf-message"
            name="message"
            placeholder="Any questions or preferred batch timing…"
            rows={3}
          />
        </div>
        <button
          type="submit"
          className="btn-primary"
          style={{ width: "100%", justifyContent: "center" }}
          disabled={loading || submitted}
        >
          {loading ? "Sending…" : submitted ? "Enquiry Sent ✓" : "Send Enquiry"}
        </button>
      </form>
      <div className={`form-success${submitted ? " show" : ""}`}>
        Thank you! We&apos;ll reach out to you within 24 hours.
      </div>
    </div>
  );
}
