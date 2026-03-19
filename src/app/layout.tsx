import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "StatusFlow ROI Calculator",
  description:
    "Estimate the hidden cost of manual status reporting and the ROI of switching to StatusFlow."
};

type RootLayoutProps = Readonly<{
  children: React.ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

