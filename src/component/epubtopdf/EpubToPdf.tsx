"use client";
import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import {
  FiFileText,
  FiCheckCircle,
  FiExternalLink,
  FiBookOpen,
  FiEye,
  FiShield,
} from "react-icons/fi";
import "./style.scss";
import {
  EPUB_FORM,
  GOOGLE_FORM_VIEW_URL,
  GOOGLE_SHEET_URL,
  submitToGoogleForm,
} from "@/lib/googleForm";

const stats = [
  { value: "700+", label: "Digital projects delivered" },
  { value: "350+", label: "Titles designed & converted" },
  { value: "24 hr", label: "Standard turnaround" },
  { value: "100%", label: "WCAG-checked output" },
];

const services = [
  {
    icon: FiBookOpen,
    title: "eBook Development",
    description:
      "Interactive, accessible eBooks for publishers, authors and educators — built to read correctly on every device and reader.",
    points: [
      "EPUB 3.0 conversion",
      "EPUB → PDF & PDF → EPUB",
      "Multi-format support (Mobi, B&N, Sony, EPUB)",
      "Fixed-layout eBooks",
      "Enhanced & animated eBooks (HTML5 / JavaScript)",
      "Print-ready PDF with bleed and trim size",
    ],
  },
  {
    icon: FiEye,
    title: "Accessibility Services",
    description:
      "Digital content that is inclusive and usable for people with disabilities, aligned with global standards and assistive technology.",
    points: [
      "Semantic structuring of content",
      "Screen reader compatibility (JAWS, NVDA, VoiceOver)",
      "WCAG-compliant design",
      "Review by accessibility experts",
      "Accessibility audits & compliance testing",
      "Alt text writing for images and graphics",
    ],
  },
  {
    icon: FiShield,
    title: "Rights & Permissions",
    description:
      "Compliant, ethical use of every multimedia asset across platforms — copyright handled to industry standards.",
    points: [
      "Image and video sourcing",
      "Copyright and permissions research",
      "Rights clearance",
      "Digital asset organisation",
      "Image editing and retouching",
      "Digital asset archiving and management",
    ],
  },
];

type FormValues = {
  name: string;
  email: string;
  conversion: string;
  files: string;
  message: string;
};

const initialValues: FormValues = {
  name: "",
  email: "",
  conversion: "",
  files: "",
  message: "",
};

const validationSchema = Yup.object({
  name: Yup.string()
    .min(3, "Name must be at least 3 characters")
    .required("Full name is required"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  conversion: Yup.string().required("Please select a service"),
  files: Yup.number()
    .typeError("Enter a number")
    .min(1, "At least 1 file")
    .required("Number of files is required"),
  message: Yup.string()
    .min(10, "Please add at least 10 characters")
    .required("Tell us a little about the project"),
});

const EpubToPdf = () => {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (values: FormValues) => {
    setError("");

    const result = await submitToGoogleForm({
      formName: "EPUB to PDF",
      formUrl: EPUB_FORM.url,
      entries: EPUB_FORM.entries,
      values,
    });

    if (result.ok) {
      setSent(true);
      return;
    }

    setError(result.error);
  };

  return (
    <section className="epub-to-pdf" id="epub-to-pdf">
      <div className="heading">
        <h4>EPUB to PDF</h4>
      </div>

      <div className="epub-inner">
        {/* ---------- intro ---------- */}
        <div className="epub-top">
          <span className="epub-badge">New Business</span>
          <h2>
            Digital Publishing &amp; <span>Accessibility</span>
          </h2>
          <p className="epub-lead">
            Our newest venture turns any <strong>EPUB</strong> into a flawless,
            print-ready <strong>PDF</strong> — layout intact, images sharp,
            fonts embedded, structure accessible. Publishers, authors, schools
            and universities send us their catalogues; we send back files ready
            to read, share, print or submit for compliance.
          </p>

          <div className="epub-stats">
            {stats.map((stat) => (
              <div className="stat" key={stat.label}>
                <h3>{stat.value}</h3>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ---------- three services ---------- */}
        <div className="epub-services">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article className="service-card" key={service.title}>
                <div className="service-icon">
                  <Icon />
                </div>
                <h3>{service.title}</h3>
                <p className="service-desc">{service.description}</p>
                <ul>
                  {service.points.map((point) => (
                    <li key={point}>
                      <FiCheckCircle className="tick" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <a className="service-more" href="#epub-form">
                  Learn More
                </a>
              </article>
            );
          })}
        </div>

        {/* ---------- highlighted form ---------- */}
        <div className="epub-bottom" id="epub-form">
          <div className="epub-intro">
            <h3 className="epub-sub">Start with a free sample</h3>
            <p>
              Send us one chapter and we will convert it free of charge, so you
              can check the typography, pagination and screen-reader output
              before committing to the full catalogue.
            </p>

            {(GOOGLE_FORM_VIEW_URL || GOOGLE_SHEET_URL) && (
              <div className="epub-links">
                {GOOGLE_FORM_VIEW_URL && (
                  <a
                    href={GOOGLE_FORM_VIEW_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="epub-link"
                  >
                    <FiFileText className="icon" />
                    Open the Google Form
                    <FiExternalLink className="ext" />
                  </a>
                )}
                {GOOGLE_SHEET_URL && (
                  <a
                    href={GOOGLE_SHEET_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="epub-link ghost"
                  >
                    <FiFileText className="icon" />
                    Enquiry Sheet
                    <FiExternalLink className="ext" />
                  </a>
                )}
              </div>
            )}
            <p className="epub-note">
              Every enquiry sent from this form is written straight into our
              Google Sheet, so nothing gets lost. Prefer Google&apos;s own
              layout? Use the form link above instead.
            </p>
          </div>

          <div className="epub-form-card">
            <div className="epub-form-head">
              <h3>Get a Free Sample Conversion</h3>
              <p>One chapter converted free — no card, no commitment.</p>
            </div>

            {sent ? (
              <div className="epub-success">
                <FiCheckCircle className="icon" />
                <h4>Request received</h4>
                <p>
                  Thank you. Your details are in our sheet and we will reply
                  with a quote and your free sample within 24 hours.
                </p>
                <button
                  type="button"
                  className="epub-submit ghost"
                  onClick={() => setSent(false)}
                >
                  Send another request
                </button>
              </div>
            ) : (
              <Formik
                initialValues={initialValues}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
              >
                {({ isSubmitting }) => (
                  <Form className="epub-form">
                    <div className="form-group">
                      <label htmlFor="epub-name">Full Name</label>
                      <Field
                        id="epub-name"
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
                      <label htmlFor="epub-email">Email Address</label>
                      <Field
                        id="epub-email"
                        type="email"
                        name="email"
                        placeholder="you@company.com"
                      />
                      <ErrorMessage
                        name="email"
                        component="div"
                        className="error"
                      />
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="epub-conversion">Service Needed</label>
                        <Field
                          as="select"
                          id="epub-conversion"
                          name="conversion"
                        >
                          <option value="">Select a service</option>
                          <option value="EPUB to PDF">EPUB → PDF</option>
                          <option value="PDF to EPUB">PDF → EPUB</option>
                          <option value="EPUB to Print Ready PDF">
                            EPUB → Print-Ready PDF
                          </option>
                          <option value="EPUB 3.0 Conversion">
                            EPUB 3.0 Conversion
                          </option>
                          <option value="Fixed Layout eBook">
                            Fixed-Layout eBook
                          </option>
                          <option value="Accessibility Audit">
                            Accessibility Audit (WCAG)
                          </option>
                          <option value="Alt Text Writing">
                            Alt Text Writing
                          </option>
                          <option value="Rights and Permissions">
                            Rights &amp; Permissions
                          </option>
                          <option value="Other">Other</option>
                        </Field>
                        <ErrorMessage
                          name="conversion"
                          component="div"
                          className="error"
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="epub-files">Number of Files</label>
                        <Field
                          id="epub-files"
                          type="number"
                          name="files"
                          min="1"
                          placeholder="e.g. 12"
                        />
                        <ErrorMessage
                          name="files"
                          component="div"
                          className="error"
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="epub-message">Project Details</label>
                      <Field
                        as="textarea"
                        id="epub-message"
                        name="message"
                        rows={4}
                        placeholder="Page size, deadline, accessibility standard, anything we should know…"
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
                      className="epub-submit"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Sending…" : "Request Free Sample"}
                    </button>

                    <p className="epub-privacy">
                      We use your details only to answer this enquiry.
                    </p>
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

export default EpubToPdf;
