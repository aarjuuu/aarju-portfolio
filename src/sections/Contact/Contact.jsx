import { useState } from "react";
import { motion } from "motion/react";
import { profile } from "../../data/profile.js";
import {
  revealContainer,
  revealUp,
  revealLine,
  scrollReveal,
} from "../../animations/variants.js";
import { ArrowUpRight } from "../../components/common/Icons.jsx";
import {
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";
import "./Contact.css";

const icons = {
  email: <Mail />,
  phone: <Phone />,
  location: <MapPin />,
  linkedin: <FaLinkedin />,
  github: <FaGithub />,
};

function buildRows({ email, contact, socials }) {
  const rows = [];
  if (email) {
    rows.push({
      key: "email",
      label: "Email",
      value: email,
      href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`,
      icon: "email",
      external: true,
});
  }
  if (contact.phone) {
    rows.push({
      key: "phone",
      label: "Phone",
      value: contact.phone,
      href: `tel:${contact.phone.replace(/[^\d+]/g, "")}`,
      icon: "phone",
    });
  }
  if (contact.location) {
    rows.push({ key: "location", label: "Location", value: contact.location, icon: "location" });
  }
  socials.forEach(({ label, href }) => {
    rows.push({
      key: label,
      label,
      value:
      label.toLowerCase() === "linkedin"
        ? "linkedin.com/in/aarju-taujale"
        : href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""),
      href,
      icon: label.toLowerCase(),
      external: true,
    });
  });
  return rows;
}

function ContactRow({ row }) {
  const inner = (
    <>
      <span className="contact__icon">{icons[row.icon] ?? <ArrowUpRight />}</span>
      <span className="contact__text">
        <span className="contact__label">{row.label}</span>
        <span className="contact__value">{row.value}</span>
      </span>
      {row.external && (
        <span className="contact__arrow" aria-hidden="true">
          <ArrowUpRight />
        </span>
      )}
    </>
  );

  return (
    <motion.li className="contact__item" variants={revealUp}>
      {row.href ? (
        <a
          className="contact__link"
          href={row.href}
          {...(row.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {inner}
        </a>
      ) : (
        <div className="contact__link contact__link--static">{inner}</div>
      )}
    </motion.li>
  );
}

// ----- Form -----

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate({ name, email, message }) {
  const errors = {};
  if (!name.trim()) errors.name = "Name is required.";
  if (!email.trim()) errors.email = "Email is required.";
  else if (!emailPattern.test(email.trim())) errors.email = "Please enter a valid email address.";
  if (!message.trim()) errors.message = "Message is required.";
  return errors;
}

function Field({ id, label, error, children }) {
  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>
        {label}
      </label>
      {children}
      {error && (
        <p className="field__error" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}

function ContactForm() {
  const { email: myEmail, contact } = profile;
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  // idle | sending | sent | opened (email app) | error
  const [status, setStatus] = useState("idle");

  const errors = validate(values);
  const showError = (key) => submitted && errors[key];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (status !== "idle" && status !== "sending") setStatus("idle");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);

    const firstInvalid = ["name", "email", "message"].find((key) => errors[key]);
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }

    const data = {
      name: values.name.trim(),
      email: values.email.trim(),
      message: values.message.trim(),
    };

    // No form service connected: hand the message to the visitor's email app.
    if (!contact.formEndpoint) {
      const subject = `Message from ${data.name}`;
      const body = `${data.message}\n\n${data.name} (${data.email})`;

      const gmailUrl = new URL("https://mail.google.com/mail/?view=cm&fs=1");
      gmailUrl.searchParams.set("to", myEmail);
      gmailUrl.searchParams.set("su", subject);
      gmailUrl.searchParams.set("body", body);

      window.open(gmailUrl.toString(), "_blank", "noopener,noreferrer");
      setStatus("opened");
      return;
      }

    setStatus("sending");
    try {
      const res = await fetch(contact.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      setValues({ name: "", email: "", message: "" });
      setSubmitted(false);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  const describe = (key) => (showError(key) ? `contact-${key}-error` : undefined);

  return (
    <motion.form className="contact__form" onSubmit={handleSubmit} noValidate variants={revealUp}>
      <Field id="contact-name" label="Name" error={showError("name")}>
        <input
          className="field__control"
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Your name"
          value={values.name}
          onChange={handleChange}
          aria-invalid={Boolean(showError("name"))}
          aria-describedby={describe("name")}
        />
      </Field>

      <Field id="contact-email" label="Email" error={showError("email")}>
        <input
          className="field__control"
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@gmail.com"
          value={values.email}
          onChange={handleChange}
          aria-invalid={Boolean(showError("email"))}
          aria-describedby={describe("email")}
        />
      </Field>

      <Field id="contact-message" label="Message" error={showError("message")}>
        <textarea
          className="field__control field__control--area"
          id="contact-message"
          name="message"
          rows={5}
          placeholder="Write a message…"
          value={values.message}
          onChange={handleChange}
          aria-invalid={Boolean(showError("message"))}
          aria-describedby={describe("message")}
        />
      </Field>

      <button className="contact__submit" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message"}
        <ArrowUpRight />
      </button>

      <p
        className={`contact__feedback${status === "error" ? " contact__feedback--error" : ""}`}
        role="status"
        aria-live="polite"
      >
        {status === "sent" && "Thank you, your message has been sent."}
        {status === "opened" &&
          `Your email app should now open with the message ready to send. If nothing opens, write to ${myEmail} directly.`}
        {status === "error" &&
          `Something went wrong and your message wasn't sent. Please try again, or email ${myEmail} directly.`}
      </p>
    </motion.form>
  );
}

// ----- Section -----

export default function Contact() {
  const { contact, email, socials } = profile;
  const rows = buildRows({ email, contact, socials });

  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <motion.div className="container" variants={revealContainer} {...scrollReveal}>
        <header className="contact__header">
          <motion.p className="contact__eyebrow" variants={revealUp}>
            <span className="contact__number">{contact.number}</span>
            <motion.span className="contact__rule" variants={revealLine} aria-hidden="true" />
            {contact.label}
          </motion.p>
          <motion.h2 id="contact-title" className="contact__title" variants={revealUp}>
            {contact.headingStart} <em>{contact.headingAccent}</em>
          </motion.h2>
          <motion.p className="contact__intro" variants={revealUp}>
            {contact.intro}
          </motion.p>
        </header>

        <div className="contact__grid">
          <div className="contact__info">
            <motion.p className="contact__availability" variants={revealUp}>
              <span className="contact__dot" aria-hidden="true" />
              {contact.availability}
            </motion.p>

            <ul className="contact__list">
              {rows.map((row) => (
                <ContactRow key={row.key} row={row} />
              ))}
            </ul>

            <motion.p className="contact__note" variants={revealUp}>
              {contact.note}
            </motion.p>
          </div>

          <ContactForm />
        </div>
      </motion.div>
    </section>
  );
}