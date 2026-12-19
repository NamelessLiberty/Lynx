import type { Metadata } from "next";
import appConfig from "../../../lynx.json";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:" + appConfig.next.port),
  title: {
    default: "Lynx",
    template: "Lynx | %s",
  },
  description: "Really advanced discord bot",
  applicationName: "Lynx",
  manifest: "/site.webmanifest",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Lynx",
    description: "Really advanced discord bot",
    type: "website",
    images: [{ url: "/logo.png", width: 512, height: 512, alt: "Lynx" }],
  },
  twitter: {
    card: "summary",
    title: "Lynx",
    description: "Really advanced discord bot",
    images: ["/logo.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased font-sans">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
