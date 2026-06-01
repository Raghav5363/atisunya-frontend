"use client";

type QuickContactIconsProps = {
  muted?: boolean;
};

const iconLinks = [
  {
    href: "https://www.linkedin.com/company/atisunyaprivatelimited/",
    label: "LinkedIn",
    icon: "linkedin",
  },
  {
    href: "mailto:info@atisunya.co",
    label: "Email",
    icon: "mail",
  },
  {
    href: "tel:+918081810673",
    label: "Call",
    icon: "phone",
  },
] as const;

function Icon({ name }: { name: (typeof iconLinks)[number]["icon"] }) {
  if (name === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
        <path d="M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3A2.02 2.02 0 0 0 3.2 5.03c0 1.1.9 2 2 2a2.02 2.02 0 0 0 .05-4.03ZM20.8 13.03c0-3.45-1.84-5.05-4.3-5.05-1.98 0-2.86 1.1-3.35 1.87V8.5H9.77V20h3.38v-6.4c0-1.68.32-3.3 2.4-3.3 2.05 0 2.08 1.92 2.08 3.4V20H21V13.03h-.2Z" />
      </svg>
    );
  }

  if (name === "mail") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
        <path d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm8 7.2L4.6 7.6A1 1 0 0 0 4 8.5V17h16V8.5a1 1 0 0 0-.6-.9L12 12.2Zm7.16-5.2H4.84L12 11.2 19.16 7Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1-.24c1.1.36 2.28.56 3.49.56a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.85 21 3 13.15 3 3.5a1 1 0 0 1 1-1H7.5a1 1 0 0 1 1 1c0 1.2.2 2.39.56 3.49a1 1 0 0 1-.24 1l-2.2 2.2Z" />
    </svg>
  );
}

export function QuickContactIcons({ muted = false }: QuickContactIconsProps) {
  const baseClass = muted
    ? "inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#d4e3ef] bg-white text-[#154f7d] shadow-[0_10px_22px_rgba(10,39,66,0.05)] transition-all duration-200 hover:-translate-y-1 hover:scale-[1.03] hover:border-[#92bfe0] hover:bg-[#eef7ff] hover:text-[#0f4d82]"
    : "inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/12 text-white shadow-[0_10px_24px_rgba(5,21,36,0.12)] backdrop-blur transition-all duration-200 hover:-translate-y-1 hover:scale-[1.03] hover:bg-white/22";

  return (
    <div className="flex items-center gap-3">
      {iconLinks.map((item) => (
        <a
          key={item.label}
          href={item.href}
          target={item.href.startsWith("http") ? "_blank" : undefined}
          rel={item.href.startsWith("http") ? "noreferrer" : undefined}
          aria-label={item.label}
          className={baseClass}
        >
          <Icon name={item.icon} />
        </a>
      ))}
    </div>
  );
}
