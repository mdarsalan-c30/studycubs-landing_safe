import type { Metadata } from "next";
import React from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Online Public Speaking Classes for Kids | India's #1 Platform",
    template: "%s | StudyCubs",
  },
  description:
    "Master the art of communication with our specialized 1:3 mentor-student ratio. Join StudyCubs to build confidence and leadership skills through personalized online oratory classes!",
  keywords:
    "public speaking India, communication skills for kids, 1:3 mentor ratio, public speaking platform, confidence building, StudyCubs, effective communication, youth oratory",
  metadataBase: new URL("https://studycubs.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "StudyCubs | India's #1 Public Speaking Platform",
    description:
      "Join India's best public speaking platform. 1:3 mentor-student ratio, 1.15-hour live sessions, and a personalized curriculum for kids.",
    url: "https://studycubs.com",
    siteName: "StudyCubs",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "StudyCubs - India's Leading Public Speaking Platform",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "StudyCubs | India's #1 Public Speaking Platform",
    description:
      "Transform your child's communication skills with India's best public speaking platform. 1:3 mentor ratio and personalized classes.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900">
        {children}
      </body>
    </html>
  );
}
