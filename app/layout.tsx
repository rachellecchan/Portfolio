import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rachelle Chan — Portfolio",
  description: "Professional portfolio of Chan Sze Huen Rachelle — Medical Biosciences, Imperial College London. Healthcare, Finance & Strategy.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
