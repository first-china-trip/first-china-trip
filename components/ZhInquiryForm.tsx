"use client";

import { useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { zhFormOptions } from "@/lib/zhSiteContent";

const formspreeEndpoint =
  process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || "https://formspree.io/f/xjgqaokz";

const requiredFields = ["name", "email", "passportCountry", "travelDates", "travelers"];

export function ZhInquiryForm() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const missing = requiredFields.filter((field) => !String(formData.get(field) || "").trim());

    if (missing.length > 0) {
      setError("请先填写必填信息，再提交路线咨询。");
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

      trackEvent("zh_sg_my_form_submit", {
        pagePath: window.location.pathname,
        interestedTrip: String(formData.get("interestedTrip") || ""),
      });
      form.reset();
      setSubmitted(true);
    } catch {
      setError("提交失败，请稍后再试，或直接通过 WhatsApp 联系我。");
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
        <Field label="姓名" name="name" required />
        <Field label="Email" name="email" type="email" required />
        <Field label="WhatsApp" name="whatsapp" placeholder="+65 / +60 / +852 ..." />
        <Field label="护照国家" name="passportCountry" required />
        <Select label="入境城市" name="arrivalCity" options={zhFormOptions.arrivalCities} />
        <Field label="出行日期" name="travelDates" placeholder="例如：2026年10月5-10日" required />
        <Field label="出行人数" name="travelers" required />
        <Field label="成人/儿童" name="adultsKids" placeholder="例如：2大1小" />
        <Select label="出行类型" name="travelStyle" options={zhFormOptions.travelStyles} />
        <Select label="感兴趣线路" name="interestedTrip" options={zhFormOptions.interestedTrips} />
        <Select label="预算范围" name="budgetRange" options={zhFormOptions.budgetRanges} />
        <Select label="最大顾虑" name="biggestConcern" options={zhFormOptions.biggestConcerns} />
        <label className="grid gap-2 md:col-span-2">
          <span className="text-sm font-bold text-ink/75">留言</span>
          <textarea
            name="message"
            rows={5}
            className="focus-ring rounded-2xl border border-ink/15 bg-cream/50 px-4 py-3 text-sm leading-6"
            placeholder="可以简单写：从哪里入境、是否带父母孩子、是否有外国朋友同行、最担心什么。"
          />
        </label>
      </div>

      {error ? <p className="mt-4 text-sm font-semibold text-red-600">{error}</p> : null}
      {submitted ? (
        <p className="mt-4 rounded-2xl bg-forest/10 p-4 text-sm font-semibold leading-6 text-forest">
          谢谢你的咨询。我会根据你的入境城市、出行日期和人数，整理一个初步路线建议，并尽快通过
          WhatsApp 或 Email 回复你。
        </p>
      ) : null}

      <button
        type="submit"
        disabled={isSubmitting}
        className="focus-ring mt-6 min-h-14 w-full rounded-full bg-orange px-6 text-sm font-black text-white transition hover:bg-[#d9632f]"
      >
        {isSubmitting ? "提交中..." : "获取我的中国路线建议"}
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

function Select({ label, name, options }: { label: string; name: string; options: string[] }) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-bold text-ink/75">{label}</span>
      <select
        name={name}
        className="focus-ring min-h-12 rounded-full border border-ink/15 bg-cream/50 px-4 text-sm"
        defaultValue=""
      >
        <option value="" disabled>
          请选择
        </option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}
