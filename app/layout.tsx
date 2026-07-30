import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mangalm Guest House | Comfortable Stay in Patna",
  description:
    "Book clean, comfortable and affordable rooms at Mangalm Guest House near Panchmukhi Hanuman Mandir, West Boring Canal Road, Patna.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    title: "Mangalm Guest House",
    description:
      "Premium guest house near Panchmukhi Hanuman Mandir, West Boring Canal Road, Patna.",
    images: ["/images/hero-hotel.png"],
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
