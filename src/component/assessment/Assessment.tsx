"use client";
import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import {
  FiCheckCircle,
  FiChevronDown,
  FiEdit3,
  FiMonitor,
  FiShield,
  FiBarChart2,
  FiLink,
  FiUsers,
  FiCloud,
} from "react-icons/fi";
import "./style.scss";
import { CONTACT_FORM, submitToGoogleForm } from "@/lib/googleForm";

/* ---------------- content ---------------- */

const audiences = [
  {
    title: "Schools & Universities",
    text: "Term exams, entrance tests and continuous classroom assessment on one platform.",
  },
  {
    title: "Certification & Awarding Bodies",
    text: "High-stakes, proctored certification exams with a defensible audit trail.",
  },
  {
    title: "Educational Publishers",
    text: "Turn your question banks into practice tests, mock papers and adaptive drills.",
  },
  {
    title: "Government & Public Sector",
    text: "Large-scale recruitment and eligibility exams across many centres and languages.",
  },
  {
    title: "Corporate L&D",
    text: "Training checks, compliance tests and skill gap analysis for distributed teams.",
  },
  {
    title: "Hiring & Recruitment",
    text: "Screening tests and coding assessments that shortlist candidates on evidence.",
  },
];

const features = [
  {
    icon: FiEdit3,
    title: "Authoring & Item Banking",
    points: [
      "40+ question templates, objective to interactive",
      "Central item bank with versioning and reuse",
      "Custom metadata tagging and blueprint mapping",
      "Math, science and geometry equation editor",
      "Audio, video and image-rich items",
      "Multilingual papers from a single bank",
    ],
  },
  {
    icon: FiMonitor,
    title: "Delivery & Scheduling",
    points: [
      "Fixed, flexible and on-demand test windows",
      "Candidate registration and seat booking",
      "Test centre and lab management",
      "Auto-save with session recovery after a dropout",
      "Low-bandwidth and fully offline delivery",
      "OMR and hybrid paper workflows",
    ],
  },
  {
    icon: FiShield,
    title: "Security & Proctoring",
    points: [
      "Lockdown secure browser delivery",
      "Question randomisation and item pooling",
      "Live, recorded and AI-assisted remote proctoring",
      "Identity verification before the exam starts",
      "Role-based access, encryption and audit logs",
      "Incident flagging and post-exam review",
    ],
  },
  {
    icon: FiBarChart2,
    title: "Psychometrics & Analytics",
    points: [
      "Classical Test Theory and Item Response Theory",
      "Item, distractor and reliability analysis",
      "Candidate, cohort and institution dashboards",
      "Learning outcome and competency mapping",
      "Standard setting and cut-score support",
      "Exportable reports for boards and regulators",
    ],
  },
  {
    icon: FiLink,
    title: "Integrations & Standards",
    points: [
      "LTI 1.3 and QTI item import / export",
      "SAML, ADFS and OAuth single sign-on",
      "Moodle, Canvas, Blackboard, Brightspace",
      "Student Information Systems and ERP",
      "Documented REST APIs and webhooks",
      "Payment gateway for paid test registration",
    ],
  },
  {
    icon: FiUsers,
    title: "Accessibility & Accommodations",
    points: [
      "Screen reader support and keyboard-only navigation",
      "Adjustable font size, contrast and colour themes",
      "Extra time, breaks and scribe accommodations",
      "WCAG-checked candidate interface",
      "Alt text on every stimulus image",
      "Language and reading support options",
    ],
  },
];

const questionTypes = [
  {
    group: "Objective",
    items: [
      "Multiple choice",
      "Multiple response",
      "True / false",
      "Matching and ordering",
      "Numeric entry",
      "Fill in the blanks",
    ],
  },
  {
    group: "Subjective",
    items: [
      "Short answer",
      "Essay and descriptive",
      "File upload",
      "Audio response",
      "Video response",
      "Rubric-scored tasks",
    ],
  },
  {
    group: "Interactive",
    items: [
      "Drag and drop",
      "Hotspot and image map",
      "Graph and chart plotting",
      "Equation and formula entry",
      "Simulation items",
      "Custom HTML5 items",
    ],
  },
];

const assessmentTypes = [
  "Formative quizzes and practice tests",
  "Summative term-end and board exams",
  "Mock papers and simulated attempts",
  "High-stakes proctored certification",
  "Computer Adaptive Testing (CAT)",
  "Multi-Stage Testing (MST)",
  "Diagnostic and placement tests",
  "Offline, hybrid and OMR exams",
];

const deployment = [
  {
    icon: FiCloud,
    title: "Public Cloud (SaaS)",
    text: "Fastest to launch. We host, patch and scale it; you run the exams.",
  },
  {
    icon: FiShield,
    title: "Private Cloud",
    text: "Your own isolated tenancy in the region your data policy requires.",
  },
  {
    icon: FiMonitor,
    title: "On-Premise",
    text: "Installed inside your data centre when regulation demands it.",
  },
  {
    icon: FiLink,
    title: "Hybrid & Test Centre",
    text: "Cloud authoring with local delivery nodes for unreliable networks.",
  },
];

const faqs = [
  {
    q: "Which question types are supported?",
    a: "Everything from standard multiple choice and true/false through to essays with rubric marking, file, audio and video submissions, and interactive HTML5 items such as drag-and-drop, hotspots and graph plotting. If you need a question format that is specific to your syllabus, we build it as a custom item type.",
  },
  {
    q: "What happens if a candidate loses internet mid-exam?",
    a: "Responses are saved continuously, not just on submit. If the connection drops, the candidate resumes from the last saved answer with the remaining time intact, subject to the rules your institution sets. For regions with weak connectivity we deploy the offline delivery model, which syncs once the network returns.",
  },
  {
    q: "Can we migrate our existing question bank?",
    a: "Yes. We import from QTI, Word, Excel and most legacy assessment platforms, including the metadata, media and correct-answer keys. We run a sample migration first so you can verify the output before the full bank moves.",
  },
  {
    q: "How is exam integrity maintained for high-stakes tests?",
    a: "Layered: a lockdown browser restricts the device, item pooling and randomisation mean no two candidates see the same paper in the same order, identity is verified before entry, and the session is proctored live or by AI with every flagged incident recorded for human review afterwards.",
  },
  {
    q: "Does it integrate with our LMS and student records?",
    a: "It does. LTI 1.3 covers most LMS platforms including Moodle, Canvas, Blackboard and Brightspace. SSO runs over SAML, ADFS or OAuth, and our REST APIs and webhooks push results back into your SIS, ERP or data warehouse.",
  },
  {
    q: "Is the platform accessible to candidates with disabilities?",
    a: "The candidate interface is built against WCAG, works with screen readers and keyboard-only navigation, and supports adjustable text size, contrast and colour themes. Accommodations such as extra time, scheduled breaks and scribe access are configured per candidate.",
  },
];

/* ---------------- demo request form ---------------- */

type DemoValues = {
  name: string;
  email: string;
  organisation: string;
  candidates: string;
  message: string;
};

const demoInitialValues: DemoValues = {
  name: "",
  email: "",
  organisation: "",
  candidates: "",
  message: "",
};

const demoSchema = Yup.object({
  name: Yup.string()
    .min(3, "Name must be at least 3 characters")
    .required("Full name is required"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  organisation: Yup.string().required("Organisation is required"),
  candidates: Yup.string().required("Please select an exam volume"),
  message: Yup.string()
    .min(10, "Please add at least 10 characters")
    .required("Tell us what you want to see in the demo"),
});

const Assessment = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleDemo = async (values: DemoValues) => {
    setError("");

    const result = await submitToGoogleForm({
      formName: "Demo Request",
      formUrl: CONTACT_FORM.url,
      entries: CONTACT_FORM.entries,
      values,
    });

    if (result.ok) {
      setSent(true);
      return;
    }

    setError(result.error);
  };

  return (
    <section className="assessment">
      <div className="heading">
        <h4>Test &amp; Assessment</h4>
      </div>

      <div className="assess-inner">
        {/* ---------- hero ---------- */}
        <div className="assess-hero">
          <span className="assess-badge">Assessment Platform</span>
          <h2>
            End-to-end online <span>examination</span>, from authoring to
            analytics
          </h2>
          <p className="assess-lead">
            We build and deliver assessment systems for institutions that cannot
            afford a failed exam day. Write the paper, bank the items, schedule
            the session, proctor it, mark it and read the psychometrics —
            without stitching five different tools together.
          </p>
        </div>

        {/* ---------- audiences ---------- */}
        <div className="assess-block">
          <h3 className="block-title">Built for every kind of examiner</h3>
          <p className="block-sub">
            The same platform, configured around how your sector actually runs
            its exams.
          </p>
          <div className="audience-grid">
            {audiences.map((item) => (
              <div className="audience-card" key={item.title}>
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ---------- features ---------- */}
        <div className="assess-block">
          <h3 className="block-title">A complete assessment management stack</h3>
          <p className="block-sub">
            Modular by design — take the whole platform, or only the pieces that
            fill the gaps in what you already run.
          </p>
          <div className="feature-grid">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <article className="feature-card" key={feature.title}>
                  <div className="feature-icon">
                    <Icon />
                  </div>
                  <h4>{feature.title}</h4>
                  <ul>
                    {feature.points.map((point) => (
                      <li key={point}>
                        <FiCheckCircle className="tick" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>

        {/* ---------- question types ---------- */}
        <div className="assess-block">
          <h3 className="block-title">Question types you can actually set</h3>
          <p className="block-sub">
            Objective, subjective and interactive items in the same paper, each
            marked the way it should be.
          </p>
          <div className="qtype-grid">
            {questionTypes.map((group) => (
              <div className="qtype-card" key={group.group}>
                <h4>{group.group}</h4>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>
                      <FiCheckCircle className="tick" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* ---------- assessment types ---------- */}
        <div className="assess-block">
          <h3 className="block-title">From a weekly quiz to a national exam</h3>
          <p className="block-sub">
            One engine behind every assessment model your calendar needs.
          </p>
          <div className="pill-grid">
            {assessmentTypes.map((type) => (
              <span className="pill" key={type}>
                <FiCheckCircle className="tick" />
                {type}
              </span>
            ))}
          </div>
        </div>

        {/* ---------- deployment ---------- */}
        <div className="assess-block">
          <h3 className="block-title">Deploy it where your data must live</h3>
          <p className="block-sub">
            Microservices architecture that scales horizontally on exam day and
            scales back down afterwards.
          </p>
          <div className="deploy-grid">
            {deployment.map((option) => {
              const Icon = option.icon;
              return (
                <div className="deploy-card" key={option.title}>
                  <Icon className="deploy-icon" />
                  <h4>{option.title}</h4>
                  <p>{option.text}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* ---------- FAQ ---------- */}
        <div className="assess-block">
          <h3 className="block-title">Frequently asked questions</h3>
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div
                className={`faq-item ${openFaq === index ? "open" : ""}`}
                key={faq.q}
              >
                <button
                  type="button"
                  className="faq-q"
                  aria-expanded={openFaq === index}
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                >
                  <span>{faq.q}</span>
                  <FiChevronDown className="chev" />
                </button>
                {openFaq === index && <p className="faq-a">{faq.a}</p>}
              </div>
            ))}
          </div>
        </div>

        {/* ---------- demo request ---------- */}
        <div className="assess-demo" id="request-demo">
          <div className="demo-copy">
            <h3>Request a walkthrough</h3>
            <p>
              Thirty minutes, your own use case. We set up a sample paper from
              your syllabus, run it end to end and show you the reports that
              come out the other side.
            </p>
            <ul>
              <li>
                <FiCheckCircle className="tick" />
                No obligation and no cost
              </li>
              <li>
                <FiCheckCircle className="tick" />
                A sample migration of your existing items
              </li>
              <li>
                <FiCheckCircle className="tick" />
                A written proposal with timelines
              </li>
            </ul>
          </div>

          <div className="demo-card">
            {sent ? (
              <div className="demo-success">
                <FiCheckCircle className="icon" />
                <h4>Request received</h4>
                <p>
                  Thank you. Our team will contact you within one working day to
                  fix a slot.
                </p>
                <button
                  type="button"
                  className="demo-submit ghost"
                  onClick={() => setSent(false)}
                >
                  Send another request
                </button>
              </div>
            ) : (
              <Formik
                initialValues={demoInitialValues}
                validationSchema={demoSchema}
                onSubmit={handleDemo}
              >
                {({ isSubmitting }) => (
                  <Form className="demo-form">
                    <h4>Book Your Demo</h4>

                    <div className="form-group">
                      <label htmlFor="assess-name">Full Name</label>
                      <Field
                        id="assess-name"
                        type="text"
                        name="name"
                        placeholder="Your name"
                      />
                      <ErrorMessage
                        name="name"
                        component="div"
                        className="error"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="assess-email">Work Email</label>
                      <Field
                        id="assess-email"
                        type="email"
                        name="email"
                        placeholder="you@institution.edu"
                      />
                      <ErrorMessage
                        name="email"
                        component="div"
                        className="error"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="assess-org">Organisation</label>
                      <Field
                        id="assess-org"
                        type="text"
                        name="organisation"
                        placeholder="School, university or company"
                      />
                      <ErrorMessage
                        name="organisation"
                        component="div"
                        className="error"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="assess-vol">Candidates per Exam</label>
                      <Field as="select" id="assess-vol" name="candidates">
                        <option value="">Select volume</option>
                        <option value="Under 500">Under 500</option>
                        <option value="500 - 5,000">500 – 5,000</option>
                        <option value="5,000 - 50,000">5,000 – 50,000</option>
                        <option value="Over 50,000">Over 50,000</option>
                      </Field>
                      <ErrorMessage
                        name="candidates"
                        component="div"
                        className="error"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="assess-msg">What should we cover?</label>
                      <Field
                        as="textarea"
                        id="assess-msg"
                        name="message"
                        rows={3}
                        placeholder="Exam type, timeline, integrations needed…"
                      />
                      <ErrorMessage
                        name="message"
                        component="div"
                        className="error"
                      />
                    </div>

                    {error && <div className="error form-error">{error}</div>}

                    <button
                      type="submit"
                      className="demo-submit"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Sending…" : "Request Demo"}
                    </button>
                  </Form>
                )}
              </Formik>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Assessment;
