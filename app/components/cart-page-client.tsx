"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FormEvent, useMemo, useState, useTransition } from "react";
import { useAuth } from "@/app/components/auth-provider";
import { useCart } from "@/app/components/cart-provider";
import { getClientApiBaseUrl } from "@/lib/site-content";

type BookingForm = {
  billingCountryCode: string;
  company: string;
  deliveryPreference: string;
  email: string;
  message: string;
  name: string;
  phone: string;
  phoneCountryCode: string;
  preferredStartWindow: string;
  teamSize: string;
};

type BookingResponse = {
  bookingId?: string;
  message?: string;
  paymentRegion?: string;
  payableAmount?: number;
  payNowUrl?: string;
  paymentGateway?: string;
  selectedCourses?: string[];
  subtotal?: number;
  supportedCurrency?: string;
};

const initialForm: BookingForm = {
  billingCountryCode: "IN",
  company: "",
  deliveryPreference: "Need recommendation",
  email: "",
  message: "",
  name: "",
  phone: "",
  phoneCountryCode: "+91",
  preferredStartWindow: "",
  teamSize: "",
};

const currencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

type RazorpayHandlerResponse = {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
};

type RazorpayOrderResponse = {
  amount: number;
  brandColor?: string;
  brandLogo?: string;
  brandName?: string;
  bookingId: string;
  currency: string;
  keyId: string;
  message?: string;
  orderId: string;
  payableAmount: number;
  paymentRegion?: string;
  subtotal: number;
  taxAmount: number;
};

type RazorpayVerificationResponse = {
  dashboardUrl?: string;
  message?: string;
  paymentId?: string;
  paymentMethod?: string;
  status?: string;
  success?: boolean;
};

type RazorpayWindow = Window & {
  Razorpay?: new (options: Record<string, unknown>) => {
    open: () => void;
  };
};

const buyerCountryOptions = [
  { value: "IN", label: "India" },
  { value: "US", label: "United States" },
  { value: "GB", label: "United Kingdom" },
  { value: "AE", label: "United Arab Emirates" },
  { value: "SG", label: "Singapore" },
  { value: "AU", label: "Australia" },
  { value: "CA", label: "Canada" },
  { value: "MY", label: "Malaysia" },
  { value: "DE", label: "Germany" },
  { value: "FR", label: "France" },
] as const;

const countryDialCodeMap: Record<string, string> = {
  AE: "+971",
  AU: "+61",
  CA: "+1",
  DE: "+49",
  FR: "+33",
  GB: "+44",
  IN: "+91",
  MY: "+60",
  SG: "+65",
  US: "+1",
};

function buildDefaultMessage(selectedCourseNames: string) {
  return `I want to continue with ${selectedCourseNames}. Please help me with the best batch, expected schedule, and payment guidance.`;
}

function buildE164Phone(phone: string, phoneCountryCode: string) {
  const trimmedPhone = phone.trim();

  if (!trimmedPhone) {
    return "";
  }

  if (trimmedPhone.startsWith("+")) {
    return `+${trimmedPhone.slice(1).replace(/\D/g, "")}`;
  }

  const digits = trimmedPhone.replace(/\D/g, "");
  const dialDigits = phoneCountryCode.replace(/\D/g, "");
  return digits ? `+${dialDigits}${digits}` : "";
}

export function CartPageClient() {
  const searchParams = useSearchParams();
  const { clearCart, items, itemCount, removeItem } = useCart();
  const { user } = useAuth();
  const selectedCourseNames = useMemo(
    () => items.map((item) => item.title).join(", "),
    [items]
  );
  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price, 0),
    [items]
  );
  const payableTotal = subtotal;
  const [form, setForm] = useState<BookingForm>(() => ({
    ...initialForm,
    email: user?.email ?? "",
    message: selectedCourseNames ? buildDefaultMessage(selectedCourseNames) : "",
    name: user?.name ?? "",
  }));
  const [feedback, setFeedback] = useState("");
  const [bookingId, setBookingId] = useState("");
  const [checkoutCurrency, setCheckoutCurrency] = useState("INR");
  const [paymentGateway, setPaymentGateway] = useState("");
  const [paymentRegion, setPaymentRegion] = useState("domestic");
  const [isPaymentPending, setIsPaymentPending] = useState(false);
  const [isPending, startTransition] = useTransition();
  const isPriorityCheckout = searchParams.get("mode") === "buy-now";
  const priorityCourseSlug = searchParams.get("course");
  const priorityCourse = items.find((item) => item.slug === priorityCourseSlug) ?? null;
  const searchQuery = searchParams.toString();
  const redirectPath = `/cart${searchQuery ? `?${searchQuery}` : ""}`;
  const isInternationalBuyer = form.billingCountryCode !== "IN";
  const checkoutPhone = buildE164Phone(form.phone, form.phoneCountryCode);

  if (!items.length) {
    return (
      <div className="rounded-[2rem] border border-[#dbe8f3] bg-white/96 p-10 text-center shadow-[0_24px_60px_rgba(19,43,69,0.08)]">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#2f6ea7]">
          Your booking cart
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-[#132b45]">
          No courses added yet.
        </h1>
        <p className="mt-4 text-base leading-8 text-[#60748f]">
          Browse the catalog, shortlist the Microsoft tracks you need, and then continue into the
          booking or buy-now flow.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/courses"
            className="inline-flex rounded-full bg-[linear-gradient(135deg,_#2f6ea7_0%,_#173d67_100%)] px-6 py-3 text-sm font-semibold text-white"
          >
            Explore courses
          </Link>
          <Link
            href="/pay-now"
            className="inline-flex rounded-full border border-[#c8deef] bg-[linear-gradient(180deg,_#f8fbff_0%,_#eaf5ff_100%)] px-6 py-3 text-sm font-semibold text-[#14466f] shadow-[0_10px_24px_rgba(10,39,66,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8ebbe0] hover:text-[#0f5f97]"
          >
            Open Pay Now
          </Link>
        </div>
      </div>
    );
  }

  async function ensureRazorpayScriptLoaded() {
    const razorpayWindow = window as RazorpayWindow;

    if (razorpayWindow.Razorpay) {
      return true;
    }

    await new Promise<void>((resolve, reject) => {
      const existingScript = document.querySelector<HTMLScriptElement>(
        'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
      );

      if (existingScript) {
        existingScript.addEventListener("load", () => resolve(), { once: true });
        existingScript.addEventListener("error", () => reject(new Error("Unable to load Razorpay Checkout.")), {
          once: true,
        });
        return;
      }

      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error("Unable to load Razorpay Checkout."));
      document.body.appendChild(script);
    });

    return Boolean(razorpayWindow.Razorpay);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback("");
    setBookingId("");
    setPaymentGateway("");

    startTransition(async () => {
      try {
        const response = await fetch(`${getClientApiBaseUrl()}/bookings`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...form,
            accountEmail: user?.email ?? "",
            items,
            source: isPriorityCheckout ? "buy-now-cart" : "cart-checkout",
          }),
        });

        const data = (await response.json()) as BookingResponse;

        if (!response.ok) {
          throw new Error(data.message ?? "Unable to save booking details.");
        }

        setFeedback(
          data.message ??
            "Your booking request has been saved. Continue to pay now when you are ready."
        );
        setBookingId(data.bookingId ?? "");
        setCheckoutCurrency(data.supportedCurrency ?? "INR");
        setPaymentGateway(data.paymentGateway ?? "");
        setPaymentRegion(data.paymentRegion ?? (isInternationalBuyer ? "international" : "domestic"));
      } catch (error) {
        setFeedback(
          error instanceof Error
            ? error.message
            : "Unable to save your booking request right now."
        );
      }
    });
  }

  async function handleRazorpayPayment() {
    if (!bookingId) {
      setFeedback("Save booking details first, then continue to payment.");
      return;
    }

    setIsPaymentPending(true);

    try {
      await ensureRazorpayScriptLoaded();

      const orderResponse = await fetch(`${getClientApiBaseUrl()}/payments/razorpay/order`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          billingCountryCode: form.billingCountryCode,
          bookingId,
          company: form.company,
          email: form.email,
          items,
          name: form.name,
          phone: checkoutPhone || form.phone,
          phoneCountryCode: form.phoneCountryCode,
        }),
      });

      const orderData = (await orderResponse.json()) as RazorpayOrderResponse;

      if (!orderResponse.ok) {
        throw new Error(orderData.message ?? "Unable to initialize payment.");
      }

      const razorpayWindow = window as RazorpayWindow;

      if (!razorpayWindow.Razorpay) {
        throw new Error("Razorpay Checkout is unavailable right now.");
      }

      const razorpay = new razorpayWindow.Razorpay({
        amount: orderData.amount,
        currency: orderData.currency,
        description: `AtiSunya Microsoft training checkout for ${items.length} course(s)`,
        image: orderData.brandLogo,
        handler: async (paymentResponse: RazorpayHandlerResponse) => {
          try {
            const verifyResponse = await fetch(
              `${getClientApiBaseUrl()}/payments/razorpay/verify`,
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({
                  bookingId,
                  ...paymentResponse,
                }),
              }
            );

            const verifyData = (await verifyResponse.json()) as RazorpayVerificationResponse;

            if (!verifyResponse.ok) {
              throw new Error(verifyData.message ?? "Payment verification failed.");
            }

            setFeedback(verifyData.message ?? "Payment completed successfully.");

            if (verifyData.success === false) {
              return;
            }

            clearCart();

            if (verifyData.dashboardUrl) {
              window.location.href = verifyData.dashboardUrl;
            }
          } catch (error) {
            setFeedback(
              error instanceof Error
                ? error.message
                : "Payment completed, but verification failed."
            );
          }
        },
        key: orderData.keyId,
        config: {
          display: {
            language: "en",
          },
        },
        modal: {
          confirm_close: true,
          ondismiss: () => {
            setFeedback("Payment window closed before completion.");
          },
        },
        name: orderData.brandName ?? "AtiSunya EduTech",
        notes: {
          bookingId,
          buyerCountryCode: form.billingCountryCode,
          paymentRegion: orderData.paymentRegion ?? paymentRegion,
        },
        order_id: orderData.orderId,
        prefill: {
          contact: checkoutPhone || form.phone,
          email: form.email,
          name: form.name,
        },
        retry: {
          enabled: true,
        },
        theme: {
          color: orderData.brandColor ?? "#0f5f97",
        },
      });

      razorpay.open();
    } catch (error) {
      setFeedback(
        error instanceof Error
          ? error.message
          : "Unable to start the Razorpay payment flow right now."
      );
    } finally {
      setIsPaymentPending(false);
    }
  }

  return (
    <div className="grid gap-8 xl:grid-cols-[1.08fr_0.92fr]">
      <div className="space-y-4">
        <div className="rounded-[1.8rem] border border-[#dbe8f3] bg-white/96 p-6 shadow-[0_18px_40px_rgba(19,43,69,0.07)]">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#2f6ea7]">
            Training checkout flow
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#132b45]">
            Review shortlisted courses, save buyer details, and continue to the payment handoff.
          </h1>
          <p className="mt-3 text-base leading-8 text-[#60748f]">
            This cart is designed for both individual learners and corporate buyers. You can save
            the booking request first, then move into pay now with a cleaner summary.
          </p>

          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {[
              "Review selected Microsoft tracks",
              "Save learner or sponsor details",
              "Continue into pay now or advisor follow-up",
            ].map((step, index) => (
              <div
                key={step}
                className="rounded-[1.4rem] border border-[#dbe8f3] bg-[#f8fbff] p-4"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#f07c2f]">
                  Step 0{index + 1}
                </p>
                <p className="mt-2 text-sm font-medium text-[#132b45]">{step}</p>
              </div>
            ))}
          </div>
        </div>

        {user ? (
          <div className="rounded-[1.6rem] border border-[#dbe8f3] bg-[#f8fbff] p-5 shadow-[0_14px_30px_rgba(19,43,69,0.05)]">
            <p className="text-sm font-semibold text-[#132b45]">Signed in as {user.name}</p>
            <p className="mt-2 text-sm leading-7 text-[#60748f]">
              Your account helps us keep the booking, dashboard access, and follow-up actions tied
              together in one learner flow.
            </p>
          </div>
        ) : (
          <div className="rounded-[1.6rem] border border-[#ffd7bf] bg-[#fff7f0] p-5 shadow-[0_14px_30px_rgba(240,124,47,0.08)]">
            <p className="text-sm font-semibold text-[#132b45]">Account connection recommended</p>
            <p className="mt-2 text-sm leading-7 text-[#60748f]">
              You can checkout without login, but creating or using your account helps keep booking
              history and learner access organized.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href={`/login?redirect=${encodeURIComponent(redirectPath)}`}
                className="rounded-full border border-[#c8deef] bg-[linear-gradient(180deg,_#f8fbff_0%,_#eaf5ff_100%)] px-5 py-3 text-sm font-semibold text-[#14466f] shadow-[0_10px_24px_rgba(10,39,66,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8ebbe0] hover:text-[#0f5f97]"
              >
                Login
              </Link>
              <Link
                href={`/signup?redirect=${encodeURIComponent(redirectPath)}`}
                className="rounded-full bg-[linear-gradient(135deg,_#2f6ea7_0%,_#173d67_100%)] px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5"
              >
                Create account
              </Link>
            </div>
          </div>
        )}

        {priorityCourse ? (
          <div className="rounded-[1.6rem] border border-[#dce8f2] bg-white p-5 shadow-[0_14px_30px_rgba(19,43,69,0.05)]">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2f6ea7]">
              Priority course
            </p>
            <p className="mt-2 text-lg font-semibold text-[#132b45]">
              {priorityCourse.examCode} - {priorityCourse.title}
            </p>
            <p className="mt-2 text-sm leading-7 text-[#60748f]">
              This request started from a direct buy-now action, so the selected course is
              highlighted here.
            </p>
          </div>
        ) : null}

        {items.map((item) => (
          <div
            key={item.slug}
            className="rounded-[1.8rem] border border-[#dbe8f3] bg-white/96 p-6 shadow-[0_18px_40px_rgba(19,43,69,0.07)]"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#edf4fb] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#2f6ea7]">
                    {item.examCode}
                  </span>
                  <span className="rounded-full border border-[#dbe8f3] bg-white px-3 py-1 text-xs font-semibold text-[#132b45]">
                    {item.level}
                  </span>
                  <span className="rounded-full border border-[#dbe8f3] bg-white px-3 py-1 text-xs font-semibold text-[#132b45]">
                    {item.role}
                  </span>
                </div>
                <h2 className="text-2xl font-semibold text-[#132b45]">{item.title}</h2>
                <p className="text-sm font-medium text-[#5d7190]">
                  {item.category}
                  {item.subcategory ? ` / ${item.subcategory}` : ""}
                </p>
                <p className="text-sm leading-7 text-[#60748f]">
                  {item.duration} / {item.format}
                </p>
                <p className="text-lg font-semibold text-[#132b45]">
                  {currencyFormatter.format(item.price)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => removeItem(item.slug)}
                className="rounded-full border border-[#ffd7bf] bg-[linear-gradient(180deg,_#fff8f2_0%,_#ffeadd_100%)] px-4 py-2 text-sm font-semibold text-[#c76122] shadow-[0_8px_20px_rgba(240,124,47,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#f3a56d]"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <aside className="rounded-[2rem] border border-[#dbe8f3] bg-white p-6 shadow-[0_28px_80px_rgba(19,43,69,0.08)]">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#2f6ea7]">
          Booking summary
        </p>
        <div className="mt-4 rounded-[1.5rem] border border-[#dbe8f3] bg-[#f8fbff] p-4 text-sm leading-7 text-[#60748f]">
          <p className="font-semibold text-[#132b45]">{itemCount} course selection(s)</p>
          <p className="mt-2">{selectedCourseNames}</p>
        </div>

        <div className="mt-4 grid gap-3 rounded-[1.6rem] border border-[#dbe8f3] bg-white p-4">
          <div className="flex items-center justify-between text-sm text-[#60748f]">
            <span>Checkout currency</span>
            <span className="font-semibold text-[#132b45]">{checkoutCurrency}</span>
          </div>
          <div className="flex items-center justify-between text-sm text-[#60748f]">
            <span>Buyer region</span>
            <span className="font-semibold text-[#132b45]">
              {isInternationalBuyer ? "International" : "Domestic"}
            </span>
          </div>
          <div className="flex items-center justify-between text-sm text-[#60748f]">
            <span>Subtotal</span>
            <span className="font-semibold text-[#132b45]">{currencyFormatter.format(subtotal)}</span>
          </div>
          <div className="flex items-center justify-between border-t border-[#e8eff5] pt-3 text-sm text-[#60748f]">
            <span className="font-semibold text-[#132b45]">Amount payable</span>
            <span className="text-lg font-semibold text-[#132b45]">
              {currencyFormatter.format(payableTotal)}
            </span>
          </div>
          <p className="text-xs leading-6 text-[#60748f]">
            This checkout uses the published course amount only. No GST is added on top in the
            website payment summary.
          </p>
          {isInternationalBuyer ? (
            <p className="rounded-[1.2rem] border border-[#dbe8f3] bg-[#f8fbff] px-3 py-2 text-xs leading-6 text-[#60748f]">
              International buyers are currently charged in INR because the published catalog is INR-based.
              Use your real email and a phone number with country code so Razorpay can process foreign cards more reliably.
            </p>
          ) : (
            <p className="rounded-[1.2rem] border border-[#dbe8f3] bg-[#f8fbff] px-3 py-2 text-xs leading-6 text-[#60748f]">
              Domestic checkout supports the standard India payment experience through Razorpay once
              the booking is saved.
            </p>
          )}
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="space-y-2">
              <span className="text-sm font-medium text-[#132b45]">Buyer country</span>
              <select
                value={form.billingCountryCode}
                onChange={(event) =>
                  setForm((current) => {
                    const nextCountryCode = event.target.value;
                    const nextDialCode =
                      countryDialCodeMap[nextCountryCode] ?? current.phoneCountryCode;
                    const shouldSyncDialCode =
                      current.phoneCountryCode ===
                      (countryDialCodeMap[current.billingCountryCode] ?? current.phoneCountryCode);

                    return {
                      ...current,
                      billingCountryCode: nextCountryCode,
                      phoneCountryCode: shouldSyncDialCode
                        ? nextDialCode
                        : current.phoneCountryCode,
                    };
                  })
                }
                className="rounded-2xl border border-[#dbe8f3] bg-[#fdfefe] px-4 py-3 text-sm text-[#132b45] outline-none focus:border-[#2f6ea7]"
              >
                {buyerCountryOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-2">
              <span className="text-sm font-medium text-[#132b45]">Phone country code</span>
              <input
                value={form.phoneCountryCode}
                onChange={(event) =>
                  setForm((current) => ({ ...current, phoneCountryCode: event.target.value }))
                }
                placeholder="+91"
                className="rounded-2xl border border-[#dbe8f3] bg-[#fdfefe] px-4 py-3 text-sm text-[#132b45] outline-none focus:border-[#2f6ea7]"
                required
              />
            </label>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <input
              value={form.name}
              onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
              placeholder="Full name"
              className="rounded-2xl border border-[#dbe8f3] bg-[#fdfefe] px-4 py-3 text-sm text-[#132b45] outline-none focus:border-[#2f6ea7]"
              required
            />
            <input
              value={form.email}
              onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
              placeholder="Work email"
              type="email"
              className="rounded-2xl border border-[#dbe8f3] bg-[#fdfefe] px-4 py-3 text-sm text-[#132b45] outline-none focus:border-[#2f6ea7]"
              required
            />
            <input
              value={form.phone}
              onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))}
              placeholder={isInternationalBuyer ? "Phone number without country code" : "Phone number"}
              className="rounded-2xl border border-[#dbe8f3] bg-[#fdfefe] px-4 py-3 text-sm text-[#132b45] outline-none focus:border-[#2f6ea7]"
              required
            />
            <input
              value={form.company}
              onChange={(event) => setForm((current) => ({ ...current, company: event.target.value }))}
              placeholder="Company name"
              className="rounded-2xl border border-[#dbe8f3] bg-[#fdfefe] px-4 py-3 text-sm text-[#132b45] outline-none focus:border-[#2f6ea7]"
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <select
              value={form.teamSize}
              onChange={(event) =>
                setForm((current) => ({ ...current, teamSize: event.target.value }))
              }
              className="rounded-2xl border border-[#dbe8f3] bg-[#fdfefe] px-4 py-3 text-sm text-[#132b45] outline-none focus:border-[#2f6ea7]"
            >
              <option value="">Select team size</option>
              <option value="1 learner">1 learner</option>
              <option value="2-10 learners">2-10 learners</option>
              <option value="11-25 learners">11-25 learners</option>
              <option value="26-50 learners">26-50 learners</option>
              <option value="50+ learners">50+ learners</option>
            </select>
            <select
              value={form.deliveryPreference}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  deliveryPreference: event.target.value,
                }))
              }
              className="rounded-2xl border border-[#dbe8f3] bg-[#fdfefe] px-4 py-3 text-sm text-[#132b45] outline-none focus:border-[#2f6ea7]"
            >
              <option value="Need recommendation">Need recommendation</option>
              <option value="Live online">Live online</option>
              <option value="Classroom">Classroom</option>
              <option value="Private team batch">Private team batch</option>
              <option value="Weekend public batch">Weekend public batch</option>
            </select>
          </div>

          <input
            value={form.preferredStartWindow}
            onChange={(event) =>
              setForm((current) => ({
                ...current,
                preferredStartWindow: event.target.value,
              }))
            }
            placeholder="Preferred start window or batch timeline"
            className="w-full rounded-2xl border border-[#dbe8f3] bg-[#fdfefe] px-4 py-3 text-sm text-[#132b45] outline-none focus:border-[#2f6ea7]"
          />

          <textarea
            value={form.message}
            onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
            placeholder="Share batch preference, learner goals, project context, or commercial notes."
            className="min-h-32 w-full rounded-[1.4rem] border border-[#dbe8f3] bg-[#fdfefe] px-4 py-3 text-sm text-[#132b45] outline-none focus:border-[#2f6ea7]"
            required
          />

          <div className="rounded-[1.4rem] border border-[#dbe8f3] bg-[#f8fbff] px-4 py-3 text-xs leading-6 text-[#60748f]">
            Razorpay checkout will open with{" "}
            <span className="font-semibold text-[#132b45]">
              {checkoutPhone || "your saved contact number"}
            </span>
            {" "}and{" "}
            <span className="font-semibold text-[#132b45]">{form.email || "your email"}</span>.
            For international payments, always use a real number with the correct country code.
          </div>

          <div className="flex flex-col gap-3">
            <button
              type="submit"
              disabled={isPending}
              className="rounded-full bg-[linear-gradient(135deg,_#2f6ea7_0%,_#173d67_100%)] px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isPending ? "Saving..." : "Save booking details"}
            </button>

            {bookingId ? (
              <button
                type="button"
                onClick={handleRazorpayPayment}
                disabled={isPaymentPending}
                className="rounded-full bg-[linear-gradient(135deg,_#f8a15d_0%,_#f07c2f_100%)] px-6 py-3 text-center text-sm font-semibold text-white shadow-[0_16px_34px_rgba(240,124,47,0.18)] transition-all duration-200 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isPaymentPending ? "Opening payment..." : "Pay securely with Razorpay"}
              </button>
            ) : null}

            {bookingId && paymentGateway !== "razorpay" ? (
              <div className="rounded-[1.4rem] border border-[#ffe0cd] bg-[#fff7f2] px-4 py-3 text-sm leading-7 text-[#9a5728]">
                Direct Razorpay checkout will become active once live Razorpay keys are added to the
                server configuration.
              </div>
            ) : null}

            <button
              type="button"
              onClick={clearCart}
              className="rounded-full border border-[#c8deef] bg-[linear-gradient(180deg,_#f8fbff_0%,_#eaf5ff_100%)] px-6 py-3 text-sm font-semibold text-[#40617f] shadow-[0_10px_24px_rgba(10,39,66,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8ebbe0] hover:text-[#0f5f97]"
            >
              Clear cart
            </button>
          </div>
        </form>

        {feedback ? (
          <div className="mt-5 rounded-[1.5rem] border border-[#dbe8f3] bg-[#f8fbff] p-4 text-sm leading-7 text-[#132b45]">
            <p>{feedback}</p>
            {bookingId ? (
              <p className="mt-2 font-semibold text-[#2f6ea7]">Booking ID: {bookingId}</p>
            ) : null}
          </div>
        ) : null}
      </aside>
    </div>
  );
}
