import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "J Tacos | Authentic Tacos & Tortas in Leesburg, VA",
  description:
    "J Tacos serves authentic tacos, birria, quesadillas, tortas, drinks, and catering in Leesburg, Virginia.",
  keywords: [
    "Leesburg tacos",
    "J Tacos",
    "birria tacos Leesburg",
    "Mexican food Leesburg",
    "tortas Leesburg",
    "taco catering Leesburg",
  ],
  openGraph: {
    title: "J Tacos | Authentic Tacos & Tortas in Leesburg, VA",
    description:
      "Authentic tacos, birria, quesadillas, tortas, drinks, and catering in Leesburg, Virginia.",
    type: "website",
    locale: "en_US",
  },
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
