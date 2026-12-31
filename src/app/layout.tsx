import type { Metadata } from "next";
import {
  Inter,
  Noto_Sans_Bengali,
  Noto_Serif_Bengali,
  Playfair_Display,
} from "next/font/google";
import "./globals.css";

const body = Inter({ subsets: ["latin"], variable: "--font-body" });
const heading = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["600", "700"],
});
const bnBody = Noto_Sans_Bengali({
  subsets: ["bengali"],
  variable: "--font-bn-body",
});
const bnHeading = Noto_Serif_Bengali({
  subsets: ["bengali"],
  variable: "--font-bn-heading",
  weight: ["600", "700"],
});

export const metadata: Metadata = { title: "Shikhify" };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        suppressHydrationWarning
        className={`${body.variable} ${heading.variable} ${bnBody.variable} ${bnHeading.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
