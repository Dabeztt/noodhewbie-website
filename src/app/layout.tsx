import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "NOODHEWBIE | Just Making Music",
  description: "Just making music. Listen to demos and connect with NOODHEWBIE.",
  keywords: ["noodhewbie", "rap", "hip hop", "music", "vietnam", "beats", "demos"],
  authors: [{ name: "NOODHEWBIE" }],
  creator: "NOODHEWBIE",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://noodhewbie.com"
  ),
  openGraph: {
    title: "NOODHEWBIE | Just Making Music",
    description: "Just making music. Listen to demos and connect.",
    type: "website",
    locale: "vi_VN",
    siteName: "NOODHEWBIE",
  },
  twitter: {
    card: "summary_large_image",
    title: "NOODHEWBIE | Just Making Music",
    description: "Just making music. Listen to demos and connect.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className={`${inter.variable} ${spaceGrotesk.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
