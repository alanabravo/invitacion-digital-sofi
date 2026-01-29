import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Invitación digital",
  description: "15 años - Sofia",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
