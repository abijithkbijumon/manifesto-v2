import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "UDF Sarkar Promises | 2026-2031",
  description: "Tracking the implementation of the 2026 Kerala UDF Manifesto",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} font-sans antialiased bg-[#F8FAFC] text-foreground`}
      >
        {children}
      </body>
    </html>
  );
}
