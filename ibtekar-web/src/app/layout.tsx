import type { Metadata } from "next";
import "./globals.css";
import Providers from "./providers";

export const metadata: Metadata = {
  title: "Ibtekar Training & Development Center",
  description: "Hands-on courses in AI, Programming, and Cybersecurity — Khor Fakkan, UAE.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <body className="font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
