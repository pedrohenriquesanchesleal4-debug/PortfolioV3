import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SmoothScroll } from "@/components/animations/SmoothScroll";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://pedrohsl-dev.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Pedro Henrique Sanches Leal · Software Developer",
    template: "%s · Pedro Henrique Sanches Leal",
  },
  description:
    "Desenvolvedor full stack focado em sistemas, arquitetura e IA aplicada. Criador do Izanagi AI, framework open source de engenharia de software orientado por agentes.",
  alternates: { canonical: siteUrl },
  openGraph: {
    title: "Pedro Henrique Sanches Leal · Software Developer",
    description:
      "Desenvolvedor full stack focado em sistemas, arquitetura e IA aplicada. Criador do Izanagi AI.",
    url: siteUrl,
    siteName: "Pedro Henrique Sanches Leal",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pedro Henrique Sanches Leal · Software Developer",
    description:
      "Desenvolvedor full stack focado em sistemas, arquitetura e IA aplicada. Criador do Izanagi AI.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
