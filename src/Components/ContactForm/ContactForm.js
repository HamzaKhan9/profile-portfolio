import React from "react";
import SendRoundedIcon from "@material-ui/icons/SendRounded";
import { send as sendMail } from "emailjs-com";
import useAnalyticsEventTracker from "src/Hooks/useAnalyticsEventTracker";
import { profile, services } from "src/Data";

// Your own EmailJS account, set in .env.local (see .env.example).
const SERVICE_ID = process.env.REACT_APP_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;
const isConfigured = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY);

const empty = { name: "", email: "", subject: "", message: "" };

const Field = ({ label, name, textarea, ...props }) => {
  const Input = textarea ? "textarea" : "input";
  return (
    <label className="field" htmlFor={`contact-${name}`}>
      <span className="field__label">{label}</span>
      <Input id={`contact-${name}`} name={name} {...props} />
    </label>
  );
};

const ContactForm = () => {
  const trackEvent = useAnalyticsEventTracker("Contact Form");
  const [state, setState] = React.useState(empty);
  const [status, setStatus] = React.useState(null); // "success" | "error" | null
  const [loading, setLoading] = React.useState(false);

  const handleInput = (e) => setState({ ...state, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isConfigured) return;
    try {
      setLoading(true);
      setStatus(null);
      trackEvent("Submit");
      await sendMail(SERVICE_ID, TEMPLATE_ID, state, PUBLIC_KEY);
      setState(empty);
      setStatus("success");
    } catch (err) {
      console.error(err);
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-card">
      <div className="form-card__bar">
        <span className="form-card__tab">Contact</span>
        <span className="form-card__meta">Karachi · PKT (UTC+5)</span>
      </div>

      <form className="form" onSubmit={handleSubmit}>
        <div className="form__row">
          <Field
            label="your name"
            name="name"
            placeholder="Jane Doe"
            autoComplete="name"
            value={state.name}
            onChange={handleInput}
            required
          />
          <Field
            label="your email"
            name="email"
            type="email"
            placeholder="jane@company.com"
            autoComplete="email"
            value={state.email}
            onChange={handleInput}
            required
          />
        </div>
        <Field
          label="what's it about?"
          name="subject"
          placeholder="A role, a product, a collaboration…"
          value={state.subject}
          onChange={handleInput}
        />
        <Field
          label="tell me about the role or project…"
          name="message"
          textarea
          rows={5}
          placeholder="We're building a SaaS dashboard / a React Native app and need…"
          value={state.message}
          onChange={handleInput}
          required
        />

        <button type="submit" className="btn btn--ink btn--pixel" disabled={loading || !isConfigured}>
          {loading ? "Sending…" : "Send message"} <SendRoundedIcon fontSize="small" />
        </button>

        {!isConfigured && (
          <p className="form__hint">
            The form isn't connected yet. Email me at{" "}
            <a href={`mailto:${profile.email}`}>{profile.email}</a>.
          </p>
        )}

        <div aria-live="polite">
          {status === "success" && (
            <p className="alert alert--success">
              Thanks! Your message was sent. I'll get back to you soon.
            </p>
          )}
          {status === "error" && (
            <p className="alert alert--error">
              Something went wrong sending your message. Please email me directly.
            </p>
          )}
        </div>
      </form>

      <div className="form-card__foot">
        <span>Talk to me about:</span>
        {services.map((s) => (
          <span key={s.heading} className="chip chip--flat">
            {s.heading}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ContactForm;
