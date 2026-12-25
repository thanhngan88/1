import type { Metadata } from "next";
import { Be_Vietnam_Pro, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin", "vietnamese"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-heading",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tran Ngoc Thanh Ngan | Business Analyst Portfolio",
  description:
    "Personal portfolio of Tran Ngoc Thanh Ngan — Business Analyst with a Manual QC background and 2+ years of experience in Corporate & Retail Banking at FPT IS.",
  keywords: [
    "Business Analyst",
    "Manual QC",
    "Agile Scrum",
    "Trade Finance",
    "Import L/C",
    "Mobile Banking",
    "Tran Ngoc Thanh Ngan",
    "FPT IS",
  ],
  openGraph: {
    title: "Tran Ngoc Thanh Ngan | Business Analyst Portfolio",
    description:
      "Business Analyst with 2+ years of hands-on experience in Corporate & Retail Banking (ACB Import L/C, HDBank Mobile Banking) at FPT IS.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${beVietnamPro.variable} ${plusJakartaSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
