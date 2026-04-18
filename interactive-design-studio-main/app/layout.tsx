import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Consulate General of India, Jaffna",
  description: "Official website for the Consulate General of India, Jaffna, Sri Lanka.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
