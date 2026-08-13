"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";

interface Errors {
  name?: string;
  email?: string;
  message?: string;
}

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const nextErrors: Errors = {};

    if (!name.trim()) {
      nextErrors.name = "Lütfen adınızı ve soyadınızı girin.";
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailPattern.test(email)) {
      nextErrors.email = "Lütfen geçerli bir e-posta adresi girin.";
    }

    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = "Mesajınız en az 10 karakter olmalıdır.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      setSubmitted(false);
      return;
    }
    setSubmitted(true);
    setName("");
    setEmail("");
    setPhone("");
    setMessage("");
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-3xl bg-white p-6 shadow-lg ring-1 ring-black/5 sm:p-10">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="text-xs font-bold uppercase tracking-wider text-teal-dark/60">
            Ad Soyad
          </label>
          <input
            id="c-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "c-name-error" : undefined}
            className="mt-2 w-full rounded-2xl border border-teal-dark/15 bg-cream px-4 py-3 text-sm text-teal-dark outline-none focus:border-teal focus:ring-2 focus:ring-teal/30"
            placeholder="Adınız Soyadınız"
          />
          {errors.name && (
            <p id="c-name-error" role="alert" className="mt-1.5 text-xs font-semibold text-red-600">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="c-email" className="text-xs font-bold uppercase tracking-wider text-teal-dark/60">
            E-posta
          </label>
          <input
            id="c-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "c-email-error" : undefined}
            className="mt-2 w-full rounded-2xl border border-teal-dark/15 bg-cream px-4 py-3 text-sm text-teal-dark outline-none focus:border-teal focus:ring-2 focus:ring-teal/30"
            placeholder="ornek@eposta.com"
          />
          {errors.email && (
            <p id="c-email-error" role="alert" className="mt-1.5 text-xs font-semibold text-red-600">
              {errors.email}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="c-phone" className="text-xs font-bold uppercase tracking-wider text-teal-dark/60">
            Telefon (opsiyonel)
          </label>
          <input
            id="c-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mt-2 w-full rounded-2xl border border-teal-dark/15 bg-cream px-4 py-3 text-sm text-teal-dark outline-none focus:border-teal focus:ring-2 focus:ring-teal/30"
            placeholder="05XX XXX XX XX"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="c-message" className="text-xs font-bold uppercase tracking-wider text-teal-dark/60">
            Mesajınız
          </label>
          <textarea
            id="c-message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={5}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "c-message-error" : undefined}
            className="mt-2 w-full rounded-2xl border border-teal-dark/15 bg-cream px-4 py-3 text-sm text-teal-dark outline-none focus:border-teal focus:ring-2 focus:ring-teal/30"
            placeholder="Bize iletmek istediğiniz mesajı yazın."
          />
          {errors.message && (
            <p id="c-message-error" role="alert" className="mt-1.5 text-xs font-semibold text-red-600">
              {errors.message}
            </p>
          )}
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-teal px-7 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-teal-dark"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        Mesajı Gönder
      </button>

      {submitted && (
        <p role="status" className="mt-4 flex items-center gap-2 text-sm font-semibold text-teal">
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          Mesajınız alındı, en kısa sürede size dönüş yapacağız.
        </p>
      )}
    </form>
  );
}
