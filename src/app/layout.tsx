import type { Metadata } from "next";
import localFont from "next/font/local";
import { Allison } from "next/font/google";
import "./globals.css";

const allison = Allison({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-allison",
});

export const metadata: Metadata = {
  title: "Star TV - Join the Galaxy",
  description: "Experience the entire Star Wars saga in one place.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.cdnfonts.com/css/coolvetica-2" rel="stylesheet" />
      </head>
      <body className={`font-coolvetica ${allison.variable}`}>{children}</body>
    </html>
  );
}
