import type { Metadata } from "next";
import "./globals.css";

import Navbar from "@/components/Navbar";
import EdsecPageTransition from "@/components/EdsecPageTransition";
import EdsecImmersiveMenu from "@/components/EdsecImmersiveMenu";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import EdsecAI from "@/components/EdsecAI";

export const metadata: Metadata = {
  metadataBase: new URL("https://edsecict.com"),
  title: {
    default: "EDSEC | Academy, Technologies & Business Solutions",
    template: "%s | EDSEC",
  },

  description:
    "EDSEC brings together Academy professional training, Technologies software development and Business Solutions IT support, cybersecurity, consulting and implementation.",

  openGraph: {
    type: "website",
    siteName: "EDSEC ICT Institute",
    title: "EDSEC — Academy, Technologies & Business Solutions",
    description: "Professional ICT training, school management systems, business software, cybersecurity and technology services in Nigeria.",
    url: "https://edsecict.com",
  },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-white antialiased">
        <EdsecPageTransition />
        <Navbar />
        <EdsecImmersiveMenu />


        {children}

        <Footer />

        <WhatsAppButton />
        <EdsecAI />
      </body>
    </html>
  );
}
