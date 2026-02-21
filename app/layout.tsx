import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { ContactModalProvider } from "./components/ContactModal";
import WhatsAppButton from "./components/WhatsAppButton";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "pramod Wedding Digital Studio | Capturing Your Most Authentic Self",
  description:
    "Premium photo studio specializing in weddings, portraits, and cinematic storytelling. The Portrait Society, The Wedding Collective, The Commercial Studio.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${cormorant.variable} ${inter.variable} font-sans antialiased bg-[#121212] text-white`}>
        <ContactModalProvider>
          {children}
          <WhatsAppButton />
        </ContactModalProvider>
      </body>
    </html>
  );
}
