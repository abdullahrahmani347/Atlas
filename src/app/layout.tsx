import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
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
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Atlas — Build your portfolio with AI in minutes",
  description:
    "Atlas is the AI-native portfolio builder. Describe your work in plain language, and Atlas designs, writes, and ships a portfolio site that gets you hired — in minutes, not months.",
  keywords: [
    "Atlas",
    "AI portfolio builder",
    "portfolio website",
    "AI design",
    "portfolio generator",
    "creative portfolio",
    "developer portfolio",
  ],
  authors: [{ name: "Atlas Team" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "Atlas — Build your portfolio with AI in minutes",
    description:
      "AI-native portfolio builder. Describe your work. Get a portfolio that gets you hired.",
    url: "https://atlas.so",
    siteName: "Atlas",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Atlas — AI portfolio builder",
    description:
      "Describe your work. Atlas designs, writes, and ships a portfolio that gets you hired.",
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
        className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} font-sans antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
