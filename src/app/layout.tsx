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
  title: "NOOBHEWBIE | Underground Rap",
  description: "Underground rap music from Vietnam. Listen to our latest demos and connect with the movement.",
  keywords: ["rap", "hip hop", "underground", "vietnam", "noobhewbie", "music"],
  openGraph: {
    title: "NOOBHEWBIE | Underground Rap",
    description: "Underground rap music from Vietnam",
    type: "website",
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
