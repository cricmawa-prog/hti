"use client";
import { useState } from "react";

const FAQS = [
  {
    q: "What courses does HTI Trading Institute offer?",
    a: "HTI Trading Institute offers courses in Basic Stock Market, Technical Analysis, Intraday Trading, Options Trading, Fundamental Analysis, Risk & Money Management, and NISM Certification preparation. Each course is designed for practical, real-market application.",
  },
  {
    q: "Where is HTI Trading Institute located?",
    a: "HTI Trading Institute is located at #305, 3rd Floor, Queens Building, Tarnaka, Secunderabad, Hyderabad, Telangana – 500007. We are near the Airtel Office, Tarnaka — easily accessible from Malkajgiri, Uppal, and Ameerpet.",
  },
  {
    q: "Is HTI Trading Institute good for beginners?",
    a: "Yes! HTI Trading Institute offers beginner-friendly courses that start from the absolute basics of the stock market and gradually progress to advanced trading strategies. No prior finance knowledge is required.",
  },
  {
    q: "How many students has HTI trained?",
    a: "HTI Trading Institute has trained 2000+ students since its inception in 2024, with a 4.9/5 rating on Justdial from 150+ verified reviews. Our students range from fresh graduates to working professionals and retired individuals.",
  },
  {
    q: "Does HTI offer live trading sessions?",
    a: "Yes. Live market sessions are a core part of the curriculum. Students practice with real-time data, analyse live charts, and learn to execute trades under expert supervision — giving them practical experience before trading independently.",
  },
  {
    q: "What is the fee for stock market courses at HTI?",
    a: "Course fees vary by programme and batch size. Contact us directly at htitradinginstitute@gmail.com or via WhatsApp for the latest batch schedule and fee structure. We offer flexible payment options.",
  },
];

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  return (
    <div className="faq-list">
      {FAQS.map((faq, i) => (
        <div
          key={i}
          className="faq-item"
          data-open={openIndex === i ? "true" : "false"}
        >
          <button
            className="faq-q"
            onClick={() => toggle(i)}
            aria-expanded={openIndex === i}
            aria-controls={`faq-answer-${i}`}
            id={`faq-question-${i}`}
          >
            <span>{faq.q}</span>
            <span className="faq-chevron" aria-hidden="true">+</span>
          </button>
          {openIndex === i && (
            <div
              className="faq-a"
              id={`faq-answer-${i}`}
              role="region"
              aria-labelledby={`faq-question-${i}`}
            >
              {faq.a}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
