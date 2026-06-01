"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BrandLogo } from "@/app/components/brand-logo";
import { HeaderAuthControls } from "@/app/components/header-auth-controls";
import { QuickContactIcons } from "@/app/components/quick-contact-icons";
import { useCart } from "@/app/components/cart-provider";
import { fallbackCourseCatalog, fallbackHomePageContent, fallbackTrainingPrograms } from "@/lib/site-data";

type DropdownMenuKey = "courses" | "training";

type MenuItem = {
  badge?: string;
  meta?: string;
  href: string;
  isCta?: boolean;
  label: string;
};

function buildCategoryHref(category: string) {
  return `/courses?category=${encodeURIComponent(category)}`;
}

const topCourseCategories = Object.entries(
  fallbackCourseCatalog.reduce<Record<string, number>>((counts, course) => {
    counts[course.category] = (counts[course.category] ?? 0) + 1;
    return counts;
  }, {})
)
  .sort((left, right) => right[1] - left[1])
  .slice(0, 6)
  .map(([category, count]) => ({
    meta: `${count} course${count === 1 ? "" : "s"}`,
    href: buildCategoryHref(category),
    label: category,
  }));

const courseMenuItems: MenuItem[] = [
  ...topCourseCategories,
  {
    href: "/courses",
    isCta: true,
    label: "View All Courses",
    meta: "Full Microsoft catalog",
  },
];

const trainingMenuItems: MenuItem[] = [
  ...fallbackTrainingPrograms.slice(0, 7).map((program) => ({
    href: `/training/${program.slug}`,
    label: program.category,
    meta: program.title,
  })),
  {
    href: "/training",
    isCta: true,
    label: "View All Training",
    meta: "All delivery formats",
  },
];

const PAY_NOW_URL = "/pay-now";

function Chevron({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={`h-4 w-4 ${className}`}>
      <path
        d="M5.25 7.5 10 12.25 14.75 7.5"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className="h-4 w-4">
      <path d="M3.25 4h1.27c.5 0 .94.34 1.06.82l.27 1.1h9.4c.77 0 1.33.72 1.14 1.47l-1.08 4.2a1.17 1.17 0 0 1-1.13.88H7.4a1.17 1.17 0 0 1-1.13-.88L4.57 4.75H3.25a.75.75 0 0 1 0-1.5Zm4.1 10.5a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0-2.3Zm7.1 0a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0-2.3Z" fill="currentColor" />
    </svg>
  );
}

function getNavClass(active: boolean) {
  return `rounded-full px-3.5 py-2 text-[14px] font-semibold transition-all duration-200 ${
    active
      ? "bg-white text-[#17314e] shadow-[0_10px_24px_rgba(10,39,66,0.08)]"
      : "text-[#17314e] hover:bg-white/72 hover:text-[#0f4775]"
  }`;
}

function getDropdownShellClass(active: boolean) {
  return `inline-flex items-center overflow-hidden rounded-full text-[14px] font-semibold transition-all duration-200 ${
    active
      ? "bg-white text-[#17314e] shadow-[0_10px_24px_rgba(10,39,66,0.08)]"
      : "text-[#17314e] hover:bg-white/72 hover:text-[#0f4775]"
  }`;
}

function Dropdown({
  items,
  isOpen,
  label,
  menuKey,
  onClose,
  onOpen,
  onToggle,
  active,
}: {
  items: MenuItem[];
  isOpen: boolean;
  label: string;
  menuKey: DropdownMenuKey;
  onClose: () => void;
  onOpen: (menu: DropdownMenuKey) => void;
  onToggle: (menu: DropdownMenuKey) => void;
  active: boolean;
}) {
  return (
    <div
      className="relative"
      onFocus={() => onOpen(menuKey)}
      onMouseEnter={() => onOpen(menuKey)}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-label={`Open ${label} menu`}
        onMouseEnter={() => onOpen(menuKey)}
        onClick={() => onToggle(menuKey)}
        className={`${getDropdownShellClass(active || isOpen)} gap-1.5 px-3.5 py-2`}
      >
        <span>{label}</span>
        <Chevron className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
      </button>
      <div
        className={`pointer-events-none invisible absolute left-0 top-full z-30 w-[min(18rem,calc(100vw-1.5rem))] pt-1.5 opacity-0 transition-all duration-150 ${
          isOpen ? "pointer-events-auto visible translate-y-0 opacity-100" : "translate-y-1"
        }`}
        onMouseEnter={() => onOpen(menuKey)}
      >
        <div className="overflow-hidden rounded-[1.15rem] border border-[#dbe7f1] bg-white/98 p-1.5 shadow-[0_22px_56px_rgba(10,39,66,0.16)] backdrop-blur-xl">
          <div className="space-y-1">
            {items.map((item) => (
              <Link
                key={`${label}-${item.label}`}
                href={item.href}
                onClick={onClose}
                className={`block rounded-[0.8rem] px-3 py-2 transition-all duration-150 ${
                  item.isCta
                    ? "border border-[#d6e6f3] bg-[#f6fbff] hover:border-[#a8c8e2] hover:bg-[#eef7ff]"
                    : "hover:bg-[#f5f9fd]"
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {item.badge ? (
                    <span className="mt-0.5 rounded-full bg-[#eaf4ff] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1f5d96]">
                      {item.badge}
                    </span>
                  ) : null}
                  <div className="min-w-0 space-y-0.5">
                    <p className="text-[13.5px] font-semibold leading-5 text-[#17314e]">
                      {item.label}
                    </p>
                    {item.meta ? (
                      <p className="text-[11.5px] leading-5 text-[#6b8097]">{item.meta}</p>
                    ) : null}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const { branding, contact } = fallbackHomePageContent;
  const { itemCount } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<DropdownMenuKey | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const isHome = pathname === "/";
  const isOverlay = isHome && !isScrolled;

  useEffect(() => {
    function onScroll() {
      setIsScrolled(window.scrollY > 24);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpenMenu(null);
  }, [pathname]);

  useEffect(() => {
    if (!openMenu) {
      return;
    }

    function handlePointerDown(event: PointerEvent) {
      if (navRef.current?.contains(event.target as Node)) {
        return;
      }

      setOpenMenu(null);
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenMenu(null);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [openMenu]);

  function openMenuNow(menu: DropdownMenuKey) {
    setOpenMenu(menu);
  }

  function closeMenu() {
    setOpenMenu(null);
  }

  function toggleMenu(menu: DropdownMenuKey) {
    setOpenMenu((current) => (current === menu ? null : menu));
  }

  return (
    <>
      <div className="border-b border-[#0f4775] bg-[linear-gradient(90deg,_#0b4e86_0%,_#0d69ad_100%)] text-white">
        <div className="site-shell flex flex-col gap-3 py-3 text-sm lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-white/92">
            <a href={`mailto:${contact.email}`} className="transition-colors hover:text-white">
              {contact.email}
            </a>
            <span className="hidden text-white/50 sm:inline">|</span>
            <a href={`tel:${contact.primaryPhone}`} className="transition-colors hover:text-white">
              {contact.primaryPhone}
            </a>
            <a href={`tel:${contact.secondaryPhone}`} className="transition-colors hover:text-white">
              {contact.secondaryPhone}
            </a>
          </div>

          <div className="ml-auto flex flex-wrap items-center justify-end gap-3">
            <HeaderAuthControls compact />
            <Link
              href="/cart"
              className="inline-flex items-center gap-2 rounded-[0.9rem] border border-[#7fb4de] bg-[linear-gradient(135deg,_rgba(13,77,130,0.88)_0%,_rgba(27,103,159,0.88)_100%)] px-4 py-2 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(5,23,39,0.14)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_32px_rgba(5,23,39,0.18)]"
            >
              <CartIcon />
              Cart{itemCount ? ` (${itemCount})` : ""}
            </Link>
            <Link
              href="/contact?intent=book-slot&source=site-header"
              className="rounded-[0.9rem] border border-[#f3a56d] bg-[linear-gradient(135deg,_#f8a15d_0%,_#f07c2f_100%)] px-5 py-2 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(240,124,47,0.24)] transition-all duration-200 hover:-translate-y-1"
            >
              Book a Call
            </Link>
            <Link
              href={PAY_NOW_URL}
              className="rounded-[0.9rem] border border-[#8dbbe0] bg-[linear-gradient(135deg,_#0f4d82_0%,_#226fb0_100%)] px-5 py-2 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(31,93,150,0.2)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(31,93,150,0.26)]"
            >
              Pay Now
            </Link>
          </div>
        </div>
      </div>

      <div
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isOverlay
            ? "border-b border-white/16 bg-white/46 backdrop-blur-lg"
            : "border-b border-[#d8e6f2] bg-white/88 shadow-[0_16px_34px_rgba(10,39,66,0.12)] backdrop-blur-xl"
        }`}
      >
        <div className="site-shell py-4">
          <div className="flex flex-col gap-4 transition-all duration-300 lg:grid lg:grid-cols-[auto_1fr_auto] lg:items-center">
            <Link
              href="/"
              className={`brand-logo-shell inline-flex items-center transition-all duration-300 ${
                isOverlay
                  ? "drop-shadow-[0_18px_36px_rgba(5,21,36,0.2)]"
                  : "drop-shadow-[0_12px_24px_rgba(10,39,66,0.08)]"
              }`}
            >
              <BrandLogo
                src={branding.logoUrl}
                alt={`${branding.name} logo`}
                width={640}
                height={180}
                priority
                className="brand-logo-motion h-auto w-[170px] object-contain md:w-[206px]"
              />
            </Link>

            <nav
              ref={navRef}
              className="flex flex-wrap items-center justify-center gap-1.5 lg:mx-6 lg:gap-2"
            >
              <Link href="/" onClick={closeMenu} className={getNavClass(pathname === "/")}>
                Home
              </Link>
              <Link href="/about" onClick={closeMenu} className={getNavClass(pathname === "/about")}>
                About
              </Link>
              <Dropdown
                label="Courses"
                items={courseMenuItems}
                menuKey="courses"
                isOpen={openMenu === "courses"}
                onClose={closeMenu}
                onOpen={openMenuNow}
                onToggle={toggleMenu}
                active={pathname.startsWith("/courses")}
              />
              <Dropdown
                label="Training"
                items={trainingMenuItems}
                menuKey="training"
                isOpen={openMenu === "training"}
                onClose={closeMenu}
                onOpen={openMenuNow}
                onToggle={toggleMenu}
                active={pathname.startsWith("/training")}
              />
              <Link href="/cart" onClick={closeMenu} className={getNavClass(pathname === "/cart")}>
                Cart
              </Link>
              <Link href="/contact" onClick={closeMenu} className={getNavClass(pathname === "/contact")}>
                Contact Us
              </Link>
            </nav>

            <div className="flex justify-end pr-1">
              <QuickContactIcons muted />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
