import type { Metadata, Viewport } from "next";

import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://alanmunjillini.github.io"),
  title: {
    default: "Alan Mu | Backend, Distributed Systems, AI Infrastructure",
    template: "%s | Alan Mu"
  },
  description:
    "Alan Mu is a UIUC Computer Science student and incoming Software Engineer at IXL Learning focused on backend systems, distributed infrastructure, cloud platforms, and AI infrastructure.",
  keywords: [
    "Alan Mu",
    "UIUC Computer Science",
    "Software Engineer",
    "Distributed Systems",
    "AI Infrastructure",
    "Backend Engineer",
    "Kubernetes",
    "Redis",
    "Kafka",
    "FastAPI"
  ],
  authors: [{ name: "Alan Mu" }],
  creator: "Alan Mu",
  openGraph: {
    title: "Alan Mu | Backend, Distributed Systems, AI Infrastructure",
    description:
      "Portfolio for Alan Mu, UIUC CS student and incoming Software Engineer at IXL Learning.",
    url: "https://alanmunjillini.github.io",
    siteName: "Alan Mu Portfolio",
    images: [
      {
        url: "/og.svg",
        width: 1200,
        height: 630,
        alt: "Alan Mu portfolio preview"
      }
    ],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Alan Mu | Software Engineer",
    description: "Backend, distributed systems, cloud, and AI infrastructure portfolio.",
    images: ["/og.svg"]
  },
  icons: {
    icon: "/favicon.svg"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#020617" }
  ]
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
