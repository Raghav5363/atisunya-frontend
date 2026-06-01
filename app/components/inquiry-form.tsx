"use client";

import { FormEvent, useState, useTransition } from "react";
import { getClientApiBaseUrl } from "@/lib/site-content";

type InquiryContext = {
  courseSlug?: string;
  courseTitle?: string;
  intent?: string;
  preferredSlot?: string;
  source?: string;
  trainingSlug?: string;
  trainingTitle?: string;
};

type InquiryCopy = {
  description?: string;
  eyebrow?: string;
  submitLabel?: string;
  title?: string;
};

type InquiryFormProps = {
  context?: InquiryContext;
  copy?: InquiryCopy;
};

type FormState = {
  company: string;
  email: string;
  message: string;
  name: string;
  phone: string;
  preferredSlot: string;
  teamSize: string;
};

function buildInitialMessage(context: InquiryContext) {
  if (context.intent === "book-slot") {
    if (context.courseTitle) {
      return `I want to book a consultation slot for ${context.courseTitle}. Please share the best learner path, next available slot, and enrollment guidance.`;
    }

    if (context.trainingTitle) {
      return `I want to book a consultation slot for ${context.trainingTitle}. Please share the best delivery option, next available slot, and enrollment guidance.`;
    }

    return "I want to book a consultation slot. Please help me with the right learning path, next available slot, and enrollment guidance.";
  }

  if (context.courseTitle) {
    return `I want guidance for ${context.courseTitle}. Please recommend the best batch, delivery model, and next steps.`;
  }

  if (context.trainingTitle) {
    return `I want guidance for ${context.trainingTitle}. Please recommend the best delivery plan and next steps.`;
  }

  return "";
}

function buildInitialState(context: InquiryContext): FormState {
  return {
    company: "",
    email: "",
    message: buildInitialMessage(context),
    name: "",
    phone: "",
    preferredSlot: context.preferredSlot ?? "",
    teamSize: "",
  };
}

export function InquiryForm({ context, copy }: InquiryFormProps) {
  const inquiryContext: InquiryContext = {
    courseSlug: context?.courseSlug ?? "",
    courseTitle: context?.courseTitle ?? "",
    intent: context?.intent ?? "general-enquiry",
    preferredSlot: context?.preferredSlot ?? "",
    source: context?.source ?? "website-contact-form",
    trainingSlug: context?.trainingSlug ?? "",
    trainingTitle: context?.trainingTitle ?? "",
  };
  const [form, setForm] = useState<FormState>(() => buildInitialState(inquiryContext));
  const [feedback, setFeedback] = useState("");
  const [referenceId, setReferenceId] = useState("");
  const [mailtoLink, setMailtoLink] = useState("");
  const [isPending, startTransition] = useTransition();
  const focusTitle = inquiryContext.courseTitle || inquiryContext.trainingTitle;
  const isBookSlot = inquiryContext.intent === "book-slot";
  const eyebrow =
    copy?.eyebrow ?? (isBookSlot ? "Book a consultation slot" : "Quick enquiry");
  const title =
    copy?.title ??
    (isBookSlot
      ? focusTitle
        ? `Book a premium consultation slot for ${focusTitle}.`
        : "Book a premium consultation slot for your learning journey."
      : "Share your training requirement and we will guide you with the right path.");
  const description =
    copy?.description ??
    (isBookSlot
      ? "Tell us what you want to learn, your preferred slot, and your team size. Our advisor will connect with the right training recommendation."
      : "Tell us about team size, certification goals, preferred technology, and timelines. Our team will connect from info@atisunya.co.");
  const submitLabel =
    copy?.submitLabel ?? (isBookSlot ? "Send slot request" : "Send inquiry");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback("");
    setReferenceId("");
    setMailtoLink("");

    startTransition(async () => {
      try {
        const response = await fetch(`${getClientApiBaseUrl()}/inquiries`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...form,
            ...inquiryContext,
          }),
        });

        const data = (await response.json()) as {
          inquiryId?: string;
          mailtoLink?: string;
          message?: string;
        };

        if (!response.ok) {
          throw new Error(data.message ?? "Request failed");
        }

        setFeedback(
          data.message ??
            "Your request has been submitted. Our team will contact you shortly."
        );
        setReferenceId(data.inquiryId ?? "");
        setMailtoLink(data.mailtoLink ?? "mailto:info@atisunya.co");
        setForm(buildInitialState(inquiryContext));
      } catch (error) {
        setFeedback(
          error instanceof Error
            ? error.message
            : "Unable to submit right now. Please try again shortly."
        );
      }
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[2rem] border border-[#dbe8f3] bg-white p-6 shadow-[0_26px_70px_rgba(19,43,69,0.08)] md:p-8"
    >
      <div className="space-y-6">
        <div className="space-y-3">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-[#2f6ea7]">
            {eyebrow}
          </p>
          <h3 className="text-2xl font-semibold tracking-tight text-[#132b45]">
            {title}
          </h3>
          <p className="text-sm leading-7 text-[#60748f]">
            {description}
          </p>
        </div>

        {focusTitle ? (
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-[#edf4fb] px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#2f6ea7]">
              {isBookSlot ? "Selected for booking" : "Selected focus"}
            </span>
            <span className="rounded-full border border-[#dbe8f3] bg-white px-3 py-1.5 text-xs font-semibold text-[#132b45]">
              {focusTitle}
            </span>
          </div>
        ) : null}

        <div className="grid gap-4 md:grid-cols-2">
          <label className="space-y-2">
            <span className="text-sm font-medium text-[#132b45]">Your name</span>
            <input
              className="w-full rounded-2xl border border-[#dbe8f3] bg-[#fdfefe] px-4 py-3 text-sm text-[#132b45] outline-none transition focus:border-[#2f6ea7]"
              value={form.name}
              onChange={(event) =>
                setForm((current) => ({ ...current, name: event.target.value }))
              }
              placeholder="Enter full name"
              required
            />
          </label>
          <label className="space-y-2">
            <span className="text-sm font-medium text-[#132b45]">Work email</span>
            <input
              className="w-full rounded-2xl border border-[#dbe8f3] bg-[#fdfefe] px-4 py-3 text-sm text-[#132b45] outline-none transition focus:border-[#2f6ea7]"
              type="email"
              value={form.email}
              onChange={(event) =>
                setForm((current) => ({ ...current, email: event.target.value }))
              }
              placeholder="name@company.com"
              required
            />
          </label>
          <label className="space-y-2">
            <span className="text-sm font-medium text-[#132b45]">Phone</span>
            <input
              className="w-full rounded-2xl border border-[#dbe8f3] bg-[#fdfefe] px-4 py-3 text-sm text-[#132b45] outline-none transition focus:border-[#2f6ea7]"
              value={form.phone}
              onChange={(event) =>
                setForm((current) => ({ ...current, phone: event.target.value }))
              }
              placeholder="+91 ..."
              required
            />
          </label>
          <label className="space-y-2">
            <span className="text-sm font-medium text-[#132b45]">Company</span>
            <input
              className="w-full rounded-2xl border border-[#dbe8f3] bg-[#fdfefe] px-4 py-3 text-sm text-[#132b45] outline-none transition focus:border-[#2f6ea7]"
              value={form.company}
              onChange={(event) =>
                setForm((current) => ({ ...current, company: event.target.value }))
              }
              placeholder="Organization name"
            />
          </label>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="space-y-2">
            <span className="text-sm font-medium text-[#132b45]">Team size</span>
            <select
              className="w-full rounded-2xl border border-[#dbe8f3] bg-[#fdfefe] px-4 py-3 text-sm text-[#132b45] outline-none transition focus:border-[#2f6ea7]"
              value={form.teamSize}
              onChange={(event) =>
                setForm((current) => ({ ...current, teamSize: event.target.value }))
              }
            >
              <option value="">Select learner size</option>
              <option value="1 learner">1 learner</option>
              <option value="2-10 learners">2-10 learners</option>
              <option value="11-25 learners">11-25 learners</option>
              <option value="26-50 learners">26-50 learners</option>
              <option value="50+ learners">50+ learners</option>
            </select>
          </label>
          <label className="space-y-2">
            <span className="text-sm font-medium text-[#132b45]">Preferred slot or timeline</span>
            <input
              className="w-full rounded-2xl border border-[#dbe8f3] bg-[#fdfefe] px-4 py-3 text-sm text-[#132b45] outline-none transition focus:border-[#2f6ea7]"
              value={form.preferredSlot}
              onChange={(event) =>
                setForm((current) => ({ ...current, preferredSlot: event.target.value }))
              }
              placeholder="This week, next Saturday, next month..."
            />
          </label>
        </div>

        <label className="space-y-2">
          <span className="text-sm font-medium text-[#132b45]">
            {isBookSlot ? "What do you want to discuss in the slot?" : "What kind of training do you need?"}
          </span>
          <textarea
            className="min-h-36 w-full rounded-[1.5rem] border border-[#dbe8f3] bg-[#fdfefe] px-4 py-3 text-sm text-[#132b45] outline-none transition focus:border-[#2f6ea7]"
            value={form.message}
            onChange={(event) =>
              setForm((current) => ({ ...current, message: event.target.value }))
            }
            placeholder="Tell us about courses, team size, goals, timelines, or certification needs."
            required
          />
        </label>

        <div className="flex flex-wrap items-center gap-4">
          <button
            type="submit"
            disabled={isPending}
            className="rounded-full bg-[linear-gradient(135deg,_#f8a15d_0%,_#f07c2f_100%)] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_16px_34px_rgba(240,124,47,0.18)] transition-all duration-200 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isPending ? "Submitting..." : submitLabel}
          </button>
          {feedback ? (
            <div className="text-sm font-medium text-[#2f6ea7]">
              <p>{feedback}</p>
              {referenceId ? (
                <p className="mt-2 text-[#132b45]">Reference ID: {referenceId}</p>
              ) : null}
              {mailtoLink ? (
                <a href={mailtoLink} className="mt-2 inline-flex underline">
                  Email info@atisunya.co directly
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </form>
  );
}
