import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nusantara Run - Petualangan Platformer Penuh Aksi",
  description: "Nusantara Run adalah game platformer penuh aksi. Berlari, melompat, dan bertarung melewati berbagai rintangan di dunia penuh warna yang terinspirasi dari budaya Indonesia.",
  keywords: ["nusantara run", "game", "platformer", "indonesia", "unity", "mobile game", "android", "ios"],
  authors: [{ name: "Nusantara Run Team" }],
  openGraph: {
    title: "Nusantara Run - Petualangan Platformer Penuh Aksi",
    description: "Berlari, melompat, dan bertarung melewati berbagai rintangan di dunia penuh warna yang terinspirasi dari budaya Indonesia.",
    type: "website",
    locale: "id_ID",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nusantara Run",
    description: "Petualangan Platformer Penuh Aksi di Dunia Nusantara",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>
        {children}
      </body>
    </html>
  );
}
