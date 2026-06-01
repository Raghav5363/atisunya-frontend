import type { Metadata, Viewport } from "next";
import { AuthProvider } from "@/app/components/auth-provider";
import { CartProvider } from "@/app/components/cart-provider";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#f4f8fc",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://atisunya.co"),
  title: {
    default: "AtiSunya EduTech | Microsoft Courses, Training & Corporate Upskilling",
    template: "%s | AtiSunya EduTech",
  },
  description:
    "Premium Microsoft training website for Azure, Power Platform, Dynamics 365, Security, DevOps, AI, trainer enablement, and corporate upskilling programs.",
  keywords: [
    "Microsoft training",
    "Azure training",
    "Power Platform training",
    "corporate upskilling",
    "MCT-led programs",
    "AtiSunya EduTech",
  ],
  openGraph: {
    title: "AtiSunya EduTech",
    description:
      "Microsoft-focused training and enterprise capability building across Azure, Dynamics 365, Power Platform, Security, DevOps, and AI.",
    url: "https://atisunya.co",
    siteName: "AtiSunya EduTech",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth antialiased">
      <body className="min-h-full flex flex-col">
        <AuthProvider>
          <CartProvider>{children}</CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
