import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Citizenship by Investment Guide",
  description:
    "Overview of 10 citizenship by investment programs with notable visa-free access highlights.",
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
