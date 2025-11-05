// src/pages/Contact.jsx
import React, { useState } from "react";
// If you want to import an image from src, put it in src/assets/Images and import:
// import campusImg from "../assets/Images/contact-campus.jpg";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(null);
  const [errors, setErrors] = useState({});

  function validate() {
    const e = {};
    if (!name.trim()) e.name = "Please enter your full name.";
    if (!email.trim()) e.email = "Please enter your email.";
    else if (!/^\S+@\S+\.\S+$/.test(email))
      e.email = "Please enter a valid email address.";
    if (!message.trim()) e.message = "Please enter your message or query.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setTimeout(() => {
      // Local-only stub (no network). Replace with real API call later.
      setSubmitting(false);
      setSuccess(
        "Thank you — your message has been received. We will get back to you soon."
      );
      setName("");
      setEmail("");
      setMessage("");
      setErrors({});
      // Optionally focus a success region or announce it to screen readers.
    }, 800);
  }

  return (
    <>
      {/* Optional: set page title if you use react-helmet, remove import/use if not needed */}
      {/* <Helmet><title>Contact — FirstClass Schools</title></Helmet> */}

      <main className="bg-white min-h-screen">
        <div className="max-w-7xl mx-auto px-6 py-12 md:py-20">
          <header className="-mt-16 mb-4 md:mb-4">
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900">
              Contact Us
            </h1>
            <p className="mt-2 text-slate-600 max-w-2xl">
              For admissions, general enquiries, or feedback — reach out and
              we'll be happy to help.
            </p>
          </header>

          {/* Top grid: details + map */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
            {/* Contact details */}
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-slate-900">
                Head Office & General Enquiries
              </h2>

              <div className="text-sm text-slate-700 space-y-3">
                <div>
                  <span className="font-medium">School Address:</span>
                  <div className="mt-1">121 Ilesa street Ilesa, Osun State</div>
                </div>

                <div>
                  <span className="font-medium">Phone:</span>
                  <div className="mt-1 space-y-1">
                    <div>
                      Chairman (WhatsApp only):{" "}
                      <a
                        className="text-amber-600 hover:underline"
                        href="tel:+2340000000000"
                      >
                        +234 000 000 0000
                      </a>
                    </div>
                    <div>
                      Hotline :{" "}
                      <a
                        className="text-amber-600 hover:underline"
                        href="tel:+2340000000000"
                      >
                        +234 000 000 0000
                      </a>
                    </div>
                  </div>
                </div>

                <div>
                  <span className="font-medium">Email:</span>
                  <div className="mt-1">
                    <a
                      className="text-amber-600 hover:underline"
                      href="mailto:info@firstclassschools.edu"
                    >
                      info@firstclassschools.edu
                    </a>
                  </div>
                </div>

                <div>
                  <span className="font-medium">Office Hours:</span>
                  <div className="mt-1">Mon — Fri: 8:00 AM — 4:30 PM</div>
                </div>
              </div>
            </div>

            {/* Map iframe (responsive) */}
            <div>
              <div className="overflow-hidden rounded-lg shadow-md">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15818.545681551994!2d4.704417814541062!3d7.614481978411777!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x10381864e6a92e51%3A0x7d0b50fcef2f8ccf!2sIlesa%2C%20Osun!5e0!3m2!1sen!2sng!4v1762301613080!5m2!1sen!2sng"
                  className="w-full h-80 md:h-96"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>

          {/* Queries & Feedback: image + form */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Optional image on left */}
            <div className="rounded-lg overflow-hidden shadow-md">
              {/* If you import an image from src use the import; otherwise put in public/assets */}
              <img
                src="/assets/Images/FullSquad.jpeg"
                alt="School leadership and staff"
                className="w-full h-64 md:h-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>

            {/* Form */}
            <div>
              <h3 className="text-2xl font-semibold text-slate-900 mb-3">
                Queries & Feedback
              </h3>

              <p className="text-slate-600 mb-6">
                We value your feedback and are happy to answer any queries you
                may have. Please complete the form below and we'll respond.
              </p>

              {success && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mb-4 rounded-md bg-emerald-50 border border-emerald-200 p-4 text-emerald-800"
                >
                  {success}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-slate-700"
                  >
                    Full name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={`mt-1 block w-full rounded-md border px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 ${
                      errors.name
                        ? "border-rose-400 focus:border-rose-400 focus:ring-rose-200"
                        : "border-slate-200 focus:border-amber-400 focus:ring-amber-200"
                    }`}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={
                      errors.name ? "contact-name-error" : undefined
                    }
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      className="mt-1 text-sm text-rose-600"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-slate-700"
                  >
                    Email address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`mt-1 block w-full rounded-md border px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 ${
                      errors.email
                        ? "border-rose-400 focus:border-rose-400 focus:ring-rose-200"
                        : "border-slate-200 focus:border-amber-400 focus:ring-amber-200"
                    }`}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? "contact-email-error" : undefined
                    }
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      className="mt-1 text-sm text-rose-600"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-slate-700"
                  >
                    Message / Query
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className={`mt-1 block w-full rounded-md border px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 ${
                      errors.message
                        ? "border-rose-400 focus:border-rose-400 focus:ring-rose-200"
                        : "border-slate-200 focus:border-amber-400 focus:ring-amber-200"
                    }`}
                    placeholder="Write your question or feedback here..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? "contact-message-error" : undefined
                    }
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      className="mt-1 text-sm text-rose-600"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center px-4 py-2 rounded-md bg-amber-500 text-white font-semibold hover:bg-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-300 disabled:opacity-60"
                  >
                    {submitting ? "Sending..." : "Submit"}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setName("");
                      setEmail("");
                      setMessage("");
                      setErrors({});
                      setSuccess(null);
                    }}
                    className="inline-flex items-center px-4 py-2 rounded-md border border-slate-200 text-slate-700 bg-white hover:bg-slate-50 focus:outline-none"
                  >
                    Reset
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
