"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { useAuth } from "@/app/components/auth-provider";
import { getClientApiBaseUrl } from "@/lib/site-content";

type DirectPaymentForm = {
  amount: string;
  billingCountryCode: string;
  company: string;
  email: string;
  name: string;
  phone: string;
  phoneCountryCode: string;
  purpose: string;
};

type ExistingBookingResponse = {
  billingCountryCode: string;
  billingCountryName: string;
  bookingId: string;
  company: string;
  email: string;
  itemCount: number;
  items: {
    category?: string;
    duration?: string;
    format?: string;
    slug: string;
    title: string;
  }[];
  message: string;
  name: string;
  payableAmount: number;
  paymentGateway?: string;
  paymentRegion: string;
  paymentStatus: string;
  phone: string;
  phoneCountryCode: string;
  source: string;
  subtotal: number;
  supportedCurrency: string;
};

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

const currencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const initialForm: DirectPaymentForm = {
  amount: "",
  billingCountryCode: "IN",
  company: "",
  email: "",
  name: "",
  phone: "",
  phoneCountryCode: "+91",
  purpose: "",
};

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
      existingScript.addEventListener(
        "error",
        () => reject(new Error("Unable to load Razorpay Checkout.")),
        { once: true }
      );
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Unable to load Razorpay Checkout."));
    document.body.appendChild(script);
  });

  return Boolean((window as RazorpayWindow).Razorpay);
}

export function PayNowPageClient() {
  const searchParams = useSearchParams();
  const bookingParam = searchParams.get("booking") ?? "";
  const { user } = useAuth();
  const [form, setForm] = useState<DirectPaymentForm>(() => ({
    ...initialForm,
    email: user?.email ?? "",
    name: user?.name ?? "",
  }));
  const [feedback, setFeedback] = useState("");
  const [lookupMessage, setLookupMessage] = useState("");
  const [currentBookingId, setCurrentBookingId] = useState("");
  const [checkoutCurrency, setCheckoutCurrency] = useState("INR");
  const [paymentRegion, setPaymentRegion] = useState("domestic");
  const [savedBooking, setSavedBooking] = useState<ExistingBookingResponse | null>(null);
  const [isLookupPending, setIsLookupPending] = useState(Boolean(bookingParam));
  const [isPaymentPending, setIsPaymentPending] = useState(false);
  const activeSavedBooking = bookingParam ? savedBooking : null;
  const activeLookupMessage = bookingParam ? lookupMessage : "";
  const activeLookupPending = Boolean(bookingParam) && (
    isLookupPending ||
    ((!activeSavedBooking || activeSavedBooking.bookingId !== bookingParam) && !activeLookupMessage)
  );
  const isSavedBookingMode = Boolean(activeSavedBooking?.bookingId);
  const isPaymentCaptured = activeSavedBooking?.paymentStatus === "captured";
  const checkoutPhone = buildE164Phone(form.phone, form.phoneCountryCode);
  const effectiveBookingId = activeSavedBooking?.bookingId || currentBookingId;
  const effectiveEmail = form.email || user?.email || "";
  const effectiveName = form.name || user?.name || "";
  const payableAmount = isSavedBookingMode
    ? activeSavedBooking?.payableAmount ?? 0
    : Number(form.amount || 0);
  const displayRegion = isSavedBookingMode
    ? paymentRegion
    : form.billingCountryCode === "IN"
      ? "domestic"
      : "international";

  useEffect(() => {
    if (!bookingParam) {
      return;
    }

    let isActive = true;

    fetch(`${getClientApiBaseUrl()}/bookings/${encodeURIComponent(bookingParam)}`)
      .then(async (response) => {
        const data = (await response.json()) as ExistingBookingResponse & { message?: string };

        if (!response.ok) {
          throw new Error(data.message ?? "Unable to load the saved booking.");
        }

        if (!isActive) {
          return;
        }

        setLookupMessage("");
        setSavedBooking(data);
        setCurrentBookingId(data.bookingId);
        setCheckoutCurrency(data.supportedCurrency || "INR");
        setPaymentRegion(data.paymentRegion || "domestic");
        setForm((current) => ({
          ...current,
          billingCountryCode: data.billingCountryCode || current.billingCountryCode,
          company: data.company || current.company,
          email: data.email || current.email,
          name: data.name || current.name,
          phone: data.phone || current.phone,
          phoneCountryCode: data.phoneCountryCode || current.phoneCountryCode,
          purpose: current.purpose || data.message || "",
        }));
      })
      .catch((error) => {
        if (!isActive) {
          return;
        }

        setSavedBooking(null);
        setLookupMessage(
          error instanceof Error ? error.message : "Unable to load the saved booking."
        );
      })
      .finally(() => {
        if (isActive) {
          setIsLookupPending(false);
        }
      });

    return () => {
      isActive = false;
    };
  }, [bookingParam]);

  async function launchRazorpayCheckout(
    orderData: RazorpayOrderResponse,
    description: string,
    bookingId: string
  ) {
    await ensureRazorpayScriptLoaded();

    const razorpayWindow = window as RazorpayWindow;

    if (!razorpayWindow.Razorpay) {
      throw new Error("Razorpay Checkout is unavailable right now.");
    }

    const razorpay = new razorpayWindow.Razorpay({
      amount: orderData.amount,
      currency: orderData.currency,
      config: {
        display: {
          language: "en",
        },
      },
      description,
      handler: async (paymentResponse: RazorpayHandlerResponse) => {
        try {
          const verifyResponse = await fetch(`${getClientApiBaseUrl()}/payments/razorpay/verify`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              bookingId,
              ...paymentResponse,
            }),
          });

          const verifyData = (await verifyResponse.json()) as RazorpayVerificationResponse;

          if (!verifyResponse.ok) {
            throw new Error(verifyData.message ?? "Payment verification failed.");
          }

          setFeedback(verifyData.message ?? "Payment completed successfully.");

          if (verifyData.success === false) {
            return;
          }

      setSavedBooking((current) =>
        current
          ? {
              ...current,
                  paymentStatus: "captured",
                }
              : current
          );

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
      image: orderData.brandLogo,
      key: orderData.keyId,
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
        paymentRegion: orderData.paymentRegion ?? displayRegion,
        purpose: form.purpose || "Direct website payment",
      },
      order_id: orderData.orderId,
      prefill: {
        contact: checkoutPhone || form.phone,
        email: effectiveEmail,
        name: effectiveName,
      },
      retry: {
        enabled: true,
      },
      theme: {
        color: orderData.brandColor ?? "#0f5f97",
      },
    });

    razorpay.open();
  }

  async function handleDirectPayment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback("");

    if (isSavedBookingMode) {
      return;
    }

    setIsPaymentPending(true);

    try {
      const orderResponse = await fetch(`${getClientApiBaseUrl()}/payments/razorpay/direct-order`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          accountEmail: user?.email ?? "",
          amount: Number(form.amount),
          email: effectiveEmail,
          name: effectiveName,
          phone: checkoutPhone || form.phone,
          source: "header-pay-now",
        }),
      });

      const orderData = (await orderResponse.json()) as RazorpayOrderResponse;

      if (!orderResponse.ok) {
        throw new Error(orderData.message ?? "Unable to initialize payment.");
      }

      setCurrentBookingId(orderData.bookingId);
      setCheckoutCurrency(orderData.currency || "INR");
      setPaymentRegion(orderData.paymentRegion || "domestic");

      await launchRazorpayCheckout(
        orderData,
        `AtiSunya direct payment of ${currencyFormatter.format(orderData.payableAmount)}`,
        orderData.bookingId
      );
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

  async function handleSavedBookingPayment() {
      if (!activeSavedBooking?.bookingId) {
        return;
      }

    setFeedback("");
    setIsPaymentPending(true);

    try {
      const orderResponse = await fetch(`${getClientApiBaseUrl()}/payments/razorpay/order`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          billingCountryCode: form.billingCountryCode,
          bookingId: activeSavedBooking.bookingId,
          company: form.company,
          email: effectiveEmail,
          name: effectiveName,
          phone: checkoutPhone || form.phone,
          phoneCountryCode: form.phoneCountryCode,
        }),
      });

      const orderData = (await orderResponse.json()) as RazorpayOrderResponse;

      if (!orderResponse.ok) {
        throw new Error(orderData.message ?? "Unable to initialize payment.");
      }

      setCurrentBookingId(orderData.bookingId);
      setCheckoutCurrency(orderData.currency || "INR");
      setPaymentRegion(orderData.paymentRegion || "domestic");

      await launchRazorpayCheckout(
        orderData,
          `AtiSunya saved booking payment for ${activeSavedBooking.bookingId}`,
          activeSavedBooking.bookingId
        );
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
    <div className="grid gap-8 xl:grid-cols-[1.02fr_0.98fr]">
      <section className="space-y-5">
        <div className="rounded-[2.2rem] bg-[linear-gradient(135deg,_#08355a_0%,_#0e5386_52%,_#176ea8_100%)] p-8 text-white shadow-[0_28px_70px_rgba(10,39,66,0.18)] md:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/72">
            {isSavedBookingMode ? "Saved payment handoff" : "Direct pay now"}
          </p>
          <h1 className="mt-4 max-w-[14ch] text-4xl font-semibold tracking-tight md:text-5xl">
            Pay the exact amount you want, with no GST added on top.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-white/82">
            Use this page for a clean Razorpay payment experience. Manual payments can be entered
            directly, and saved course bookings can be completed from the same premium payment flow.
          </p>

          <div className="mt-7 grid gap-3 sm:grid-cols-3">
            {[
              "Manual amount support from the top Pay Now button",
              "Domestic and international buyer details in one flow",
              "Exact catalog or entered amount only without tax add-ons",
            ].map((item) => (
              <div
                key={item}
                className="rounded-[1.5rem] border border-white/12 bg-white/10 px-4 py-4 text-sm leading-7 text-white/80 backdrop-blur"
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-[1.8rem] border border-[#dbe8f3] bg-white/96 p-6 shadow-[0_18px_40px_rgba(19,43,69,0.07)]">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#1f5d96]">
              Payment mode
            </p>
            <p className="mt-3 text-2xl font-semibold tracking-tight text-[#132b45]">
              {isSavedBookingMode ? "Saved booking checkout" : "Direct Razorpay payment"}
            </p>
            <p className="mt-3 text-sm leading-7 text-[#60748f]">
              {isSavedBookingMode
                ? "This payment link is tied to a saved booking record, so the published amount is already locked in."
                : "Enter the exact amount you want to collect. The same amount is sent to Razorpay without GST markup."}
            </p>
          </div>

          <div className="rounded-[1.8rem] border border-[#dbe8f3] bg-white/96 p-6 shadow-[0_18px_40px_rgba(19,43,69,0.07)]">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#1f5d96]">
              Checkout summary
            </p>
            <div className="mt-4 space-y-3 text-sm text-[#60748f]">
              <div className="flex items-center justify-between">
                <span>Currency</span>
                <span className="font-semibold text-[#132b45]">{checkoutCurrency}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Region</span>
                <span className="font-semibold capitalize text-[#132b45]">{displayRegion}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Amount payable</span>
                <span className="text-lg font-semibold text-[#132b45]">
                  {currencyFormatter.format(payableAmount || 0)}
                </span>
              </div>
              <div className="rounded-[1.2rem] border border-[#dbe8f3] bg-[#f8fbff] px-4 py-3 text-xs leading-6 text-[#60748f]">
                The amount shown here is the final amount sent to Razorpay. No GST is added in this
                website checkout flow.
              </div>
            </div>
          </div>
        </div>

        {activeLookupMessage ? (
          <div className="rounded-[1.6rem] border border-[#ffd7bf] bg-[#fff7f0] px-5 py-4 text-sm leading-7 text-[#9a5728]">
            {activeLookupMessage}
          </div>
        ) : null}
      </section>

      <aside className="rounded-[2rem] border border-[#dbe8f3] bg-white p-6 shadow-[0_28px_80px_rgba(19,43,69,0.08)]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#2f6ea7]">
              Payment details
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#132b45]">
              {isSavedBookingMode ? "Complete payment" : "Launch Pay Now"}
            </h2>
          </div>

          {effectiveBookingId ? (
            <span className="rounded-full border border-[#dbe8f3] bg-[#f8fbff] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#1f5d96]">
              {effectiveBookingId}
            </span>
          ) : null}
        </div>

        {activeLookupPending ? (
          <div className="mt-6 rounded-[1.6rem] border border-[#dbe8f3] bg-[#f8fbff] px-5 py-4 text-sm text-[#60748f]">
            Loading saved booking details...
          </div>
        ) : null}

        {activeSavedBooking ? (
          <div className="mt-6 rounded-[1.7rem] border border-[#dbe8f3] bg-[#f8fbff] p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm font-semibold text-[#132b45]">
                {activeSavedBooking.itemCount
                  ? `${activeSavedBooking.itemCount} selected course(s)`
                  : "Saved direct payment request"}
              </p>
              <span className="rounded-full border border-[#d1e4f4] bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#2f6ea7]">
                {activeSavedBooking.paymentStatus.replace(/_/g, " ")}
              </span>
            </div>
            {activeSavedBooking.items.length ? (
              <div className="mt-4 space-y-3">
                {activeSavedBooking.items.map((item) => (
                  <div
                    key={item.slug}
                    className="rounded-[1.2rem] border border-[#dbe8f3] bg-white px-4 py-3"
                  >
                    <p className="font-semibold text-[#132b45]">{item.title}</p>
                    <p className="mt-1 text-sm text-[#60748f]">
                      {[item.category, item.duration, item.format].filter(Boolean).join(" / ")}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-sm leading-7 text-[#60748f]">
                {activeSavedBooking.message}
              </p>
            )}
          </div>
        ) : null}

        <form onSubmit={handleDirectPayment} className="mt-6 space-y-4">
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
              value={effectiveName}
              onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
              placeholder="Full name"
              className="rounded-2xl border border-[#dbe8f3] bg-[#fdfefe] px-4 py-3 text-sm text-[#132b45] outline-none focus:border-[#2f6ea7]"
              required
            />
            <input
              value={effectiveEmail}
              onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
              placeholder="Email address"
              type="email"
              className="rounded-2xl border border-[#dbe8f3] bg-[#fdfefe] px-4 py-3 text-sm text-[#132b45] outline-none focus:border-[#2f6ea7]"
              required
            />
            <input
              value={form.phone}
              onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))}
              placeholder="Phone number"
              className="rounded-2xl border border-[#dbe8f3] bg-[#fdfefe] px-4 py-3 text-sm text-[#132b45] outline-none focus:border-[#2f6ea7]"
              required
            />
            <input
              value={form.company}
              onChange={(event) =>
                setForm((current) => ({ ...current, company: event.target.value }))
              }
              placeholder="Company name"
              className="rounded-2xl border border-[#dbe8f3] bg-[#fdfefe] px-4 py-3 text-sm text-[#132b45] outline-none focus:border-[#2f6ea7]"
            />
          </div>

          {!isSavedBookingMode ? (
            <input
              value={form.amount}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  amount: event.target.value.replace(/[^\d]/g, ""),
                }))
              }
              placeholder="Enter amount in INR"
              inputMode="numeric"
              className="w-full rounded-2xl border border-[#dbe8f3] bg-[#fdfefe] px-4 py-3 text-sm text-[#132b45] outline-none focus:border-[#2f6ea7]"
              required
            />
          ) : (
            <div className="rounded-[1.4rem] border border-[#dbe8f3] bg-[#f8fbff] px-4 py-3 text-sm leading-7 text-[#60748f]">
              Saved booking amount:{" "}
              <span className="font-semibold text-[#132b45]">
                {currencyFormatter.format(activeSavedBooking?.payableAmount ?? 0)}
              </span>
            </div>
          )}

          <textarea
            value={form.purpose}
            onChange={(event) => setForm((current) => ({ ...current, purpose: event.target.value }))}
            placeholder="Purpose, invoice note, or training reference"
            className="min-h-28 w-full rounded-[1.4rem] border border-[#dbe8f3] bg-[#fdfefe] px-4 py-3 text-sm text-[#132b45] outline-none focus:border-[#2f6ea7]"
          />

          <div className="rounded-[1.4rem] border border-[#dbe8f3] bg-[#f8fbff] px-4 py-3 text-xs leading-6 text-[#60748f]">
            Razorpay will open with{" "}
            <span className="font-semibold text-[#132b45]">
              {checkoutPhone || "your phone number"}
            </span>{" "}
            and <span className="font-semibold text-[#132b45]">{effectiveEmail || "your email"}</span>.
            Use a real phone number with the correct country code for the cleanest domestic and
            international payment experience.
          </div>

          <div className="flex flex-col gap-3">
            {isSavedBookingMode ? (
              <button
                type="button"
                onClick={handleSavedBookingPayment}
                disabled={isPaymentPending || isPaymentCaptured}
                className="rounded-full bg-[linear-gradient(135deg,_#f8a15d_0%,_#f07c2f_100%)] px-6 py-3 text-center text-sm font-semibold text-white shadow-[0_16px_34px_rgba(240,124,47,0.18)] transition-all duration-200 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isPaymentCaptured
                  ? "Payment already captured"
                  : isPaymentPending
                    ? "Opening payment..."
                    : "Pay saved booking with Razorpay"}
              </button>
            ) : (
              <button
                type="submit"
                disabled={isPaymentPending}
                className="rounded-full bg-[linear-gradient(135deg,_#0f4d82_0%,_#226fb0_100%)] px-6 py-3 text-sm font-semibold text-white shadow-[0_16px_34px_rgba(10,39,66,0.16)] transition-all duration-200 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isPaymentPending ? "Opening payment..." : "Pay now with Razorpay"}
              </button>
            )}

            <Link
              href="/courses"
              className="rounded-full border border-[#c8deef] bg-[linear-gradient(180deg,_#f8fbff_0%,_#eaf5ff_100%)] px-6 py-3 text-center text-sm font-semibold text-[#40617f] shadow-[0_10px_24px_rgba(10,39,66,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8ebbe0] hover:text-[#0f5f97]"
            >
              Explore courses
            </Link>
          </div>
        </form>

        {feedback ? (
          <div className="mt-5 rounded-[1.5rem] border border-[#dbe8f3] bg-[#f8fbff] p-4 text-sm leading-7 text-[#132b45]">
            <p>{feedback}</p>
            {effectiveBookingId ? (
              <p className="mt-2 font-semibold text-[#2f6ea7]">Reference: {effectiveBookingId}</p>
            ) : null}
          </div>
        ) : null}
      </aside>
    </div>
  );
}
