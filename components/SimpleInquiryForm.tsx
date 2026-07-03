"use client";

import { useState } from "react";
import { formOptions } from "@/lib/formOptions";

const formspreeEndpoint =
  process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || "https://formspree.io/f/xjgqaokz";

const requiredFields = ["name", "email", "passportCountry", "travelDates", "travelers"];

const interestedTrips = [
  "Shenzhen Local Life Tour",
  "Hong Kong + Shenzhen 4 Days",
  "Shenzhen + Guangzhou + Guilin 6 Days",
  "Not sure yet",
];

type SimpleInquiryFormProps = {
  submitLabel?: string;
  successMessage?: string;
};

export function SimpleInquiryForm({
  submitLabel = "Send My Route Details",
  successMessage = "Thank you. I’ll review your details and reply with a suggested Shenzhen / Mainland China route within 24 hours.",
}: SimpleInquiryFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const missing = requiredFields.filter((field) => !String(formData.get(field) || "").trim());

    if (missing.length > 0) {
      setError("Please complete the required fields before submitting.");
      setSubmitted(false);
      return;
    }

    const searchParams = new URLSearchParams(window.location.search);
    formData.set("pagePath", `${window.location.pathname}${window.location.search}`);
    formData.set("referrer", document.referrer);
    formData.set("utm_source", searchParams.get("utm_source") || "");
    formData.set("utm_medium", searchParams.get("utm_medium") || "");
    formData.set("utm_campaign", searchParams.get("utm_campaign") || "");
    formData.set("utm_content", searchParams.get("utm_content") || "");
    formData.set("utm_term", searchParams.get("utm_term") || "");

    setError("");
    setSubmitted(false);
    setIsSubmitting(true);

    try {
      const response = await fetch(formspreeEndpoint, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Formspree submission failed");
      }

      form.reset();
      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please try again or message me on WhatsApp.");
      setSubmitted(false);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[2rem] border border-ink/10 bg-white p-5 shadow-soft sm:p-7"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Name" name="name" required />
        <Field label="Email" name="email" type="email" required />
        <Field label="WhatsApp" name="whatsapp" placeholder="+1 000 000 0000" />
        <Field label="Passport country" name="passportCountry" required />
        <Select
          label="Arrival city"
          name="arrivalCity"
          options={formOptions.arrivalCities}
          required
        />
        <Field
          label="Travel dates"
          name="travelDates"
          placeholder="Example: Oct 5-10, 2026"
          required
        />
        <Field label="Number of travelers" name="travelers" required />
        <Select label="Interested trip" name="interestedTrip" options={interestedTrips} />
        <Select
          label="Biggest concern"
          name="biggestConcern"
          options={formOptions.biggestConcern}
        />
        <label className="grid gap-2 md:col-span-2">
          <span className="text-sm font-bold text-ink/75">Message</span>
          <textarea
            name="message"
            rows={5}
            className="focus-ring rounded-2xl border border-ink/15 bg-cream/50 px-4 py-3 text-sm"
            placeholder="Tell us if you want a day trip, 4-day route, Guangzhou / Guilin extension or help with payment and transport."
          />
        </label>
      </div>
      {error ? <p className="mt-4 text-sm font-semibold text-red-600">{error}</p> : null}
      {submitted ? (
        <p className="mt-4 rounded-2xl bg-forest/10 p-4 text-sm font-semibold text-forest">
          {successMessage}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={isSubmitting}
        className="focus-ring mt-6 min-h-14 w-full rounded-full bg-orange px-6 text-sm font-black text-white transition hover:bg-[#d9632f]"
      >
        {isSubmitting ? "Sending..." : submitLabel}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-bold text-ink/75">
        {label}
        {required ? " *" : ""}
      </span>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="focus-ring min-h-12 rounded-full border border-ink/15 bg-cream/50 px-4 text-sm"
      />
    </label>
  );
}

function Select({
  label,
  name,
  options,
  required = false,
}: {
  label: string;
  name: string;
  options: string[];
  required?: boolean;
}) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-bold text-ink/75">
        {label}
        {required ? " *" : ""}
      </span>
      <select
        name={name}
        required={required}
        className="focus-ring min-h-12 rounded-full border border-ink/15 bg-cream/50 px-4 text-sm"
        defaultValue=""
      >
        <option value="" disabled>
          Select one
        </option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}
