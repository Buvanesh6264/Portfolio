import { useEffect, useRef, useState } from "react";
import "../style/Contact.css";
import {
  FaCheck,
  FaExclamationCircle,
  FaWhatsapp,
  FaLinkedin,
  FaGithub,
  FaRegCopy,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaFeatherAlt,
} from "react-icons/fa";
import emailjs from "@emailjs/browser";
import Reveal from "./Reveal";
import { Crow } from "./Crow";
import CrowDispatch, { Takeoff, FLIGHT_MS } from "./CrowDispatch";

const EMAIL = "bbuvanesh19@gmail.com";
const MAX_MESSAGE = 500;
const MIN_MESSAGE = 10;
const TAKEOFF_MS = 1300; // the crows get at least this long, however fast the message goes
const PURPOSES = ["Full-Time", "Freelance", "Collab"];
const EMPTY = { name: "", email: "", message: "" };

const MAP = "https://www.google.com/maps/search/?api=1&query=Karur%2C%20Tamil%20Nadu%2C%20India";

const quickLinks = [
  {
    label: "WhatsApp",
    icon: <FaWhatsapp />,
    href: "https://wa.me/918098406902?text=Hi%20Buvanesh%2C%20I%20saw%20your%20portfolio",
  },
  { label: "LinkedIn", icon: <FaLinkedin />, href: "https://www.linkedin.com/in/buvanesh-m-3a976b212" },
  { label: "GitHub", icon: <FaGithub />, href: "https://github.com/Buvanesh6264" },
];

// Each returns what is wrong with the value, or "" when it is fine.
const RULES = {
  name: (value) => {
    if (!value) return "Please enter your name.";
    return /\p{L}.*\p{L}/u.test(value) ? "" : "Please enter your full name.";
  },
  email: (value) => {
    if (!value) return "Please enter your email address.";
    return /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[^\s@.]{2,}$/.test(value)
      ? ""
      : "That email doesn't look right. Example: name@example.com";
  },
  message: (value) => {
    if (!value) return "Please write a message.";
    return value.length >= MIN_MESSAGE ? "" : `Please write at least ${MIN_MESSAGE} characters.`;
  },
};

const check = (name, value) => RULES[name](value.trim());

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const Field = ({ name, label, error, as: Tag = "input", children, ...rest }) => (
  <div className={`field ${error ? "invalid" : ""}`}>
    <label htmlFor={name}>{label}</label>
    <div className="field-box">
      <Tag
        id={name}
        name={name}
        aria-required="true"
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        {...rest}
      />
    </div>
    <div className="field-foot">
      {error && <p id={`${name}-error`} className="field-error"><FaExclamationCircle aria-hidden="true" /> {error}</p>}
      {children}
    </div>
  </div>
);

const Contact = () => {
  const form = useRef(null);
  const mounted = useRef(true);
  const busy = useRef(false); // set at once, so a fast double click can't send twice
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [purpose, setPurpose] = useState(PURPOSES[0]);
  // idle -> sending -> flying -> sent, or back to the form as "error"
  const [status, setStatus] = useState("idle");
  const [copied, setCopied] = useState(false);
  const sending = status === "sending";

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const handleChange = ({ target: { name, value } }) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    // once a field has been marked wrong, its message follows what is typed
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: check(name, value) }));
    if (status === "error") setStatus("idle");
  };

  // Leaving a field checks it, unless it was only passed through.
  const handleBlur = ({ target: { name, value } }) => {
    if (value) setErrors((prev) => ({ ...prev, [name]: check(name, value) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (busy.current) return;

    const found = Object.fromEntries(Object.keys(EMPTY).map((name) => [name, check(name, values[name])]));
    setErrors(found);
    const firstWrong = Object.keys(EMPTY).find((name) => found[name]);
    if (firstWrong) {
      form.current.elements[firstWrong].focus();
      return;
    }

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    busy.current = true;
    setStatus("sending");
    try {
      await Promise.all([
        emailjs.send(
          "service_cy3lb6w",
          "template_rf1i83c",
          {
            name: values.name.trim(),
            email: values.email.trim(),
            // inside the message, so it arrives without changing the email template
            message: `Looking for: ${purpose}\n\n${values.message.trim()}`,
          },
          { publicKey: "e6cNkb-WMl2YBJ2UN" }
        ),
        wait(calm ? 0 : TAKEOFF_MS),
      ]);
    } catch (error) {
      console.log("FAILED...", error?.text ?? error);
      if (mounted.current) setStatus("error");
      return;
    } finally {
      busy.current = false;
    }
    if (!mounted.current) return;
    setValues(EMPTY);
    if (!calm) {
      setStatus("flying");
      await wait(FLIGHT_MS);
    }
    if (mounted.current) setStatus("sent");
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (err) {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const delivered = status === "flying" || status === "sent";

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <Reveal>
          <h2 className="section-title">
            Get in <span className="gradient-text">Touch</span>
          </h2>
          <p className="section-subtitle">
            Have a project, an opportunity or just want to say hi? My inbox is always open.
          </p>
        </Reveal>

        <Reveal className="contact-panel">
          <div className="contact-top">
            <span className="contact-tag">Contact</span>
            <span className="contact-status">Available for collaboration, IST (UTC +5:30)</span>
          </div>

          <div className="contact-columns">
            <div className="contact-info">
              <h3>
                Let's build something <span className="gradient-text">great</span> together.
              </h3>
              <p>
                Drop a message and I'll get back to you. Prefer a quicker chat? Reach me directly
                on any of these.
              </p>

              <dl className="contact-details">
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                    <button type="button" className="detail-action" onClick={copyEmail} aria-label="Copy email address">
                      {copied ? "Copied" : "Copy"} {copied ? <FaCheck /> : <FaRegCopy />}
                    </button>
                  </dd>
                </div>
                <div>
                  <dt>Phone</dt>
                  <dd>
                    <span>+91 8098406902</span>
                    <a href="tel:+918098406902" className="detail-action">Call <FaPhoneAlt /></a>
                  </dd>
                </div>
                <div>
                  <dt>Location</dt>
                  <dd>
                    <span>Karur, Tamil Nadu, India</span>
                    <a href={MAP} target="_blank" rel="noopener noreferrer" className="detail-action">Map <FaMapMarkerAlt /></a>
                  </dd>
                </div>
              </dl>

              <div className="quick-links">
                {quickLinks.map((q) => (
                  <a key={q.label} href={q.href} target="_blank" rel="noopener noreferrer">
                    {q.icon} {q.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="contact-form-side">
              <form
                ref={form}
                onSubmit={handleSubmit}
                className={`contact-form ${sending ? "sending" : ""}`}
                inert={delivered}
                noValidate
              >
                <fieldset className="purpose">
                  <legend>What are we building?</legend>
                  {PURPOSES.map((p) => (
                    <label key={p}>
                      <input type="radio" name="purpose" value={p} checked={purpose === p} onChange={() => setPurpose(p)} />
                      <span>{p}</span>
                    </label>
                  ))}
                </fieldset>

                <Field
                  name="name"
                  label="Full name"
                  placeholder="Your name"
                  autoComplete="name"
                  maxLength={80}
                  value={values.name}
                  error={errors.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  readOnly={sending}
                />
                <Field
                  name="email"
                  label="Email address"
                  type="email"
                  placeholder="name@example.com"
                  autoComplete="email"
                  maxLength={120}
                  value={values.email}
                  error={errors.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  readOnly={sending}
                />
                <Field
                  as="textarea"
                  name="message"
                  label="Your message"
                  placeholder="Tell me about your project, ideas or timeline..."
                  rows="3"
                  maxLength={MAX_MESSAGE}
                  value={values.message}
                  error={errors.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  readOnly={sending}
                >
                  <span className={`char-count ${values.message.length > MAX_MESSAGE - 50 ? "warn" : ""}`}>
                    {values.message.length} / {MAX_MESSAGE}
                  </span>
                </Field>

                <div className="send-row">
                  {sending && <Takeoff />}
                  <button type="submit" className="send-btn" aria-disabled={sending}>
                    {sending ? "Sending..." : "Send Message"} <FaFeatherAlt aria-hidden="true" />
                    <svg className="send-crow" viewBox="-50 -42 100 62" aria-hidden="true"><Crow /></svg>
                  </button>
                </div>

                <p className="form-error" role="alert">
                  {status === "error" && (
                    <>
                      <FaExclamationCircle aria-hidden="true" /> The message didn't go through. Your text is
                      still here, so please try again or email me directly.
                    </>
                  )}
                </p>
              </form>

              {delivered && <CrowDispatch step={status} onAgain={() => setStatus("idle")} />}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
