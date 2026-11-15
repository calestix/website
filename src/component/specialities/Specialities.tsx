import React from "react";
import Link from "next/link";
import { FiBookOpen, FiClipboard, FiArrowRight, FiCheck } from "react-icons/fi";
import "./style.scss";

const specialities = [
  {
    icon: FiBookOpen,
    tag: "New Business",
    title: "EPUB to PDF & Digital Publishing",
    text: "We turn eBooks into flawless, print-ready PDFs — layout intact, fonts embedded, structure accessible. Conversion, WCAG accessibility and rights clearance under one roof.",
    points: [
      "EPUB 3.0 & print-ready PDF conversion",
      "WCAG accessibility audits and alt text",
      "Rights, permissions and asset management",
    ],
    link: "/epub-to-pdf",
    cta: "Explore EPUB to PDF",
  },
  {
    icon: FiClipboard,
    tag: "Platform",
    title: "Test & Assessment",
    text: "End-to-end online examination, from authoring to analytics. Bank the items, schedule the session, proctor it, mark it and read the psychometrics — on one platform.",
    points: [
      "Item banking and 40+ question templates",
      "Secure delivery with remote proctoring",
      "IRT / CTT psychometrics and dashboards",
    ],
    link: "/test-and-assessment",
    cta: "Explore Assessments",
  },
];

const Specialities = () => {
  return (
    <section className="specialities">
      <div className="heading">
        <h4>What We Specialise In</h4>
      </div>

      <p className="spec-lead">
        Alongside our web and app work, two dedicated practices run as their own
        businesses — each with its own team, tooling and delivery process.
      </p>

      <div className="spec-grid">
        {specialities.map((item) => {
          const Icon = item.icon;
          return (
            <article className="spec-card" key={item.title}>
              <div className="spec-top">
                <div className="spec-icon">
                  <Icon />
                </div>
                <span className="spec-tag">{item.tag}</span>
              </div>

              <h3>{item.title}</h3>
              <p className="spec-text">{item.text}</p>

              <ul>
                {item.points.map((point) => (
                  <li key={point}>
                    <FiCheck className="tick" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <Link href={item.link} className="spec-link">
                {item.cta}
                <FiArrowRight className="arrow" />
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default Specialities;
