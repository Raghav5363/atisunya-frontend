"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/app/components/cart-provider";
import { type Course } from "@/lib/site-data";

export function CartActions({ course }: { course: Course }) {
  const router = useRouter();
  const { addItem, items } = useCart();
  const [isAdding, setIsAdding] = useState(false);
  const isInCart = items.some((item) => item.slug === course.slug);

  function handleAddToCart() {
    addItem(course);
    setIsAdding(true);
    window.setTimeout(() => {
      setIsAdding(false);
    }, 1400);
  }

  return (
    <div className="grid gap-3 md:grid-cols-3">
      <button
        type="button"
        onClick={handleAddToCart}
        className="rounded-full border border-[#c8deef] bg-[linear-gradient(180deg,_#f8fbff_0%,_#eaf5ff_100%)] px-5 py-3 text-sm font-semibold text-[#14466f] shadow-[0_10px_24px_rgba(10,39,66,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8ebbe0] hover:text-[#0f5f97]"
      >
        {isAdding || isInCart ? "Added to cart" : "Add to cart"}
      </button>
      <button
        type="button"
        onClick={() => {
          addItem(course);
          router.push(`/cart?mode=buy-now&course=${encodeURIComponent(course.slug)}`);
        }}
        className="rounded-full bg-[linear-gradient(135deg,_#2f6ea7_0%,_#173d67_100%)] px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5"
      >
        Buy now
      </button>
      <Link
        href={`/contact?intent=book-slot&source=course-card&courseSlug=${encodeURIComponent(course.slug)}&course=${encodeURIComponent(course.title)}`}
        className="rounded-full border border-[#ffd7bf] bg-[linear-gradient(180deg,_#fff7f1_0%,_#ffe9d9_100%)] px-5 py-3 text-center text-sm font-semibold text-[#cf6421] shadow-[0_10px_24px_rgba(240,124,47,0.09)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#f3a56d] hover:text-[#b95618]"
      >
        Talk to advisor
      </Link>
    </div>
  );
}
