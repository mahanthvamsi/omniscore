import type { Metadata } from "next";
import GlobalNav from "@/components/GlobalNav";
import Footer from "@/components/Footer";
import RadioPlayer from "@/components/RadioPlayer";
import "./globals.css";

export const metadata: Metadata = {
  title: "OmniScore Pro — Live Sports Intelligence",
  description: "Real-time scores, news, fixtures and AI insights for Rugby, Football, Cricket and Formula 1.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700;800;900&family=Geist+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      {/* pb-14 ensures content is never hidden behind the fixed radio bar */}
      <body className="min-h-screen flex flex-col bg-[#FFF8E7] pb-14">
        <GlobalNav />
        <main className="flex-1">{children}</main>
        <Footer />
        <RadioPlayer />
      </body>
    </html>
  );
}