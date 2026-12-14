import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TypeRush — Ready. Set. Type.",
  description:
    "Your keyboard is your engine. Your speed is your weapon. Race solo or challenge friends in TypeRush.",
  keywords: ["typing test", "typing game", "WPM", "racing game"],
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
