"use client";
import { useState } from "react";
import { site } from "@/content/site";
import s from "./ContactForm.module.css";

/** Opens the visitor's own email app with the message filled in, so no server or API key is needed. */
export function ContactForm() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);
  return (
    <form className={s.form} noValidate onSubmit={(e) => {
      e.preventDefault();
      if (!message.trim()) { setError(true); document.getElementById("message")?.focus(); return; }
      const subject = name.trim() ? `Hello from ${name.trim()}` : "Hello from your portfolio";
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    }}>
      <label htmlFor="name">Your name</label>
      <input id="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
      <label htmlFor="message">What are you working on?</label>
      <textarea id="message" rows={6} value={message} aria-invalid={error} aria-describedby={error ? "message-error" : undefined}
        onChange={(e) => { setMessage(e.target.value); setError(false); }} />
      {error && <p id="message-error" className={s.error}>Write a line or two first, then open the email.</p>}
      <button className="btn btn-solid" type="submit">Open in your email app</button>
    </form>
  );
}
