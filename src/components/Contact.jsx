import React, { useState } from "react";
import Reveal from "./Reveal";
import Icon from "./Icons";
import { PROFILE } from "../data";
import "./Contact.css";

const EMPTY_FORM = { name: "", email: "", subject: "", message: "" };

// One label + input (or textarea) + error text.
// Used four times below so the form stays short.
function Field({ label, name, value, error, onChange, type = "text", autoComplete, multiline }) {
  const inputProps = { name, value, onChange, "aria-invalid": !!error };

  return (
    <label className="field">
      <span>{label}</span>
      {multiline ? (
        <textarea rows="6" {...inputProps} />
      ) : (
        <input type={type} autoComplete={autoComplete} {...inputProps} />
      )}
      {error && <em>{error}</em>}
    </label>
  );
}

// Returns an object of error messages (empty object = form is valid)
function validate(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = "Please enter your name";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = "Enter a valid email";
  if (!form.subject.trim()) errors.subject = "Please add a subject";
  if (!form.message.trim()) errors.message = "Please write a message";
  return errors;
}

export default function Contact() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  // Runs on every keystroke: save the value and clear that field's error
  function handleChange(event) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: "" });
    setSent(false);
  }

  // Runs when the button is clicked OR Enter is pressed in a field
  function handleSubmit(event) {
    event.preventDefault();

    const newErrors = validate(form);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return; // stop, show the errors

    // Build the email text: message + who sent it
    const body = `${form.message.trim()}\n\n--\nFrom: ${form.name.trim()}\nReply to: ${form.email.trim()}`;
    const subject = encodeURIComponent(form.subject.trim());

    // This opens the visitor's email app with everything filled in
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${encodeURIComponent(body)}`;

    setSent(true);
    setForm(EMPTY_FORM);
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal>
          <h2 className="h2">Have a Project or Opportunity in Mind?</h2>
          <p className="lead">
            I'm always interested in connecting with developers, recruiters, and teams working on exciting technology
            projects.
          </p>
        </Reveal>

        <div className="contact">
          {/* ---------- Left: email + LinkedIn cards ---------- */}
          <div className="contact__side">
            <Reveal>
              <a className="card card--hover contact__item" href={`mailto:${PROFILE.email}`}>
                <Icon name="mail" size={30} className="contact__icon" />
                <div>
                  <small>Email</small>
                  <strong>{PROFILE.email}</strong>
                </div>
              </a>
            </Reveal>

            <Reveal delay={110}>
              <a className="card card--hover contact__item" href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                <Icon name="linkedin" size={30} className="contact__icon" />
                <div>
                  <small>LinkedIn</small>
                  <strong>My LinkedIn profile</strong>
                </div>
              </a>
            </Reveal>
          </div>

          {/* ---------- Right: the form ---------- */}
          <Reveal delay={150} className="card form-card">
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <Field label="Full Name" name="name" value={form.name} error={errors.name} onChange={handleChange} autoComplete="name" />
                <Field label="Email Address" name="email" type="email" value={form.email} error={errors.email} onChange={handleChange} autoComplete="email" />
              </div>

              <Field label="Subject" name="subject" value={form.subject} error={errors.subject} onChange={handleChange} />
              <Field label="Message" name="message" value={form.message} error={errors.message} onChange={handleChange} multiline />

              <button type="submit" className="btn btn--grad btn--block">
                <Icon name="send" size={20} /> Compose Email
              </button>

              <p className="form-note" role="status">
                {sent
                  ? "Opening your email app with the message prefilled…"
                  : "Direct form delivery isn't configured yet, so this opens your email app with the message prefilled."}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
