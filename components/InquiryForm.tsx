"use client";

import { useState } from "react";
import { formOptions } from "@/lib/formOptions";

const requiredFields = ["name", "email", "arrivalCity", "travelDates", "travelers"];

export function InquiryForm() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const missing = requiredFields.filter((field) => !String(formData.get(field) || "").trim());

    if (missing.length > 0) {
      setError("Please complete the required fields before submitting.");
      setSubmitted(false);
      return;
    }

    setError("");
    setSubmitted(true);
    // TODO: Connect this form to Formspree, Airtable, Supabase or an email API.
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[2rem] border border-ink/10 bg-white p-5 shadow-soft sm:p-7"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Name" name="name" required />
        <Field label="Email" name="email" type="email" required />
        <Field label="WhatsApp" name="whatsapp" />
        <Field label="Passport country" name="passportCountry" />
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
        <Field label="Adults / kids" name="adultsKids" placeholder="Example: 2 adults, 1 child" />
        <Select
          label="Have you been to China before?"
          name="visitedChina"
          options={formOptions.visitedChina}
        />
        <Select label="Travel style" name="travelStyle" options={formOptions.travelStyle} />
        <Select
          label="Interested route"
          name="interestedRoute"
          options={formOptions.interestedRoute}
        />
        <Select label="Budget range" name="budgetRange" options={formOptions.budgetRange} />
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
            placeholder="Tell us what you want to experience, your pace, hotel preference or any concern."
          />
        </label>
      </div>
      {error ? <p className="mt-4 text-sm font-semibold text-red-600">{error}</p> : null}
      {submitted ? (
        <p className="mt-4 rounded-2xl bg-forest/10 p-4 text-sm font-semibold text-forest">
          Thank you. We will review your trip details and reply with a suggested China route.
        </p>
      ) : null}
      <button
        type="submit"
        className="focus-ring mt-6 min-h-14 w-full rounded-full bg-orange px-6 text-sm font-black text-white transition hover:bg-[#d9632f]"
      >
        Get My China Trip Plan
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
