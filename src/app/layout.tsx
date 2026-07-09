import type { Metadata } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
  weight: ["400"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Atlas — A portfolio that sounds like you, not your last intern",
  description:
    "Atlas drafts, designs, and ships your portfolio in the time it takes to make coffee. Built by people who got tired of watching good work die in a Google Doc.",
  keywords: [
    "Atlas",
    "AI portfolio builder",
    "portfolio website",
    "AI design",
    "portfolio generator",
  ],
  authors: [{ name: "Atlas Labs" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "Atlas — A portfolio that sounds like you",
    description:
      "Describe your work. Atlas ships a portfolio that gets you hired. In minutes.",
    url: "https://atlas.so",
    siteName: "Atlas",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Atlas — A portfolio that sounds like you",
    description:
      "Describe your work. Atlas ships a portfolio that gets you hired.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${instrumentSerif.variable} ${inter.variable} ${jetbrainsMono.variable} font-sans antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
