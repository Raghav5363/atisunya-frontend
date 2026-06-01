"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { type HomePageContent } from "@/lib/site-data";

function Arrow({ direction }: { direction: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
      <path
        d={direction === "left" ? "m14.5 5.75-6.25 6.25 6.25 6.25" : "m9.5 5.75 6.25 6.25-6.25 6.25"}
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.9"
      />
    </svg>
  );
}

export function HomeHero({ content }: { content: HomePageContent }) {
  const slides = content.hero.slides;
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSlide = slides[activeIndex];

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 5600);

    return () => window.clearInterval(interval);
  }, [slides.length]);

  return (
    <section className="-mt-[6.4rem] overflow-hidden pt-[6.4rem] md:-mt-[7rem] md:pt-[7rem]">
      <div className="relative min-h-[84vh] bg-[#082845]">
        <div className="absolute inset-0">
          {slides.map((slide, index) => (
            <div
              key={slide.title}
              className={`absolute inset-0 transition-all duration-700 ${
                index === activeIndex ? "scale-100 opacity-100" : "scale-[1.02] opacity-0"
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority={index === 0}
                sizes="100vw"
                className="object-cover"
                style={{ objectPosition: slide.imagePosition ?? "center center" }}
              />
            </div>
          ))}
          <div className="absolute inset-0 bg-[linear-gradient(90deg,_rgba(5,21,36,0.72)_0%,_rgba(5,21,36,0.42)_30%,_rgba(5,21,36,0.12)_56%,_rgba(5,21,36,0.18)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,_rgba(5,21,36,0.18)_0%,_rgba(5,21,36,0)_24%,_rgba(5,21,36,0.12)_100%)]" />
        </div>

        <button
          type="button"
          aria-label="Previous slide"
          onClick={() => setActiveIndex((current) => (current - 1 + slides.length) % slides.length)}
          className="absolute left-5 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/18 bg-[rgba(5,21,36,0.34)] text-white backdrop-blur-sm transition-all duration-300 hover:bg-[rgba(5,21,36,0.58)] md:left-8"
        >
          <Arrow direction="left" />
        </button>

        <button
          type="button"
          aria-label="Next slide"
          onClick={() => setActiveIndex((current) => (current + 1) % slides.length)}
          className="absolute right-5 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/18 bg-[rgba(5,21,36,0.34)] text-white backdrop-blur-sm transition-all duration-300 hover:bg-[rgba(5,21,36,0.58)] md:right-8"
        >
          <Arrow direction="right" />
        </button>

        <div className="site-shell relative flex min-h-[84vh] items-center py-16 md:py-20">
          <div className="max-w-2xl text-white">
            <div className="inline-flex rounded-full border border-white/18 bg-[rgba(255,255,255,0.08)] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/92 backdrop-blur-sm">
              {activeSlide.badge}
            </div>
            <h1 className="mt-5 max-w-[12ch] text-4xl font-semibold tracking-tight text-white drop-shadow-[0_12px_28px_rgba(5,21,36,0.42)] md:text-[4.35rem] md:leading-[1.02]">
              {activeSlide.title}
            </h1>
            <p className="mt-4 max-w-[40rem] text-base leading-8 text-white/88 drop-shadow-[0_8px_18px_rgba(5,21,36,0.34)] md:text-lg">
              {activeSlide.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={content.hero.primaryCta.href}
                className="inline-flex min-w-[190px] items-center justify-center rounded-full bg-[linear-gradient(135deg,_#0f4d82_0%,_#226fb0_100%)] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_16px_34px_rgba(5,21,36,0.22)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(5,21,36,0.3)]"
              >
                <span>{content.hero.primaryCta.label}</span>
              </Link>
              <Link
                href={content.hero.secondaryCta.href}
                className="inline-flex min-w-[190px] items-center justify-center rounded-full bg-[linear-gradient(135deg,_#f8a15d_0%,_#f07c2f_100%)] px-7 py-3.5 text-sm font-semibold !text-white shadow-[0_16px_34px_rgba(240,124,47,0.22)] transition-all duration-300 hover:-translate-y-1"
              >
                <span>Book a Slot</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-7 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3">
          {slides.map((slide, index) => (
            <button
              key={`${slide.badge}-dot`}
              type="button"
              aria-label={`Go to slide ${index + 1}`}
              onClick={() => setActiveIndex(index)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                index === activeIndex
                  ? "w-10 bg-white shadow-[0_8px_18px_rgba(5,21,36,0.28)]"
                  : "w-2.5 bg-white/58 hover:bg-white/78"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
