import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Reboot - The Workout Planner & Fitness App for Beginners | Australia",
  description:
    "Reboot is the beginner-friendly workout planner and fitness app that keeps it simple. Affordable gym companion with easy workout plans, progress tracking, and zero judgement. Try free today.",
  keywords: [
    "fitness app",
    "workout planner",
    "beginner gym workout",
    "gym app",
    "workout app",
    "gym companion app",
    "beginner fitness app",
    "workout plans",
    "gym workout plan",
    "Australia fitness app",
  ],
  authors: [{ name: "Reboot" }],
  openGraph: {
    title: "Reboot - The Workout Planner & Fitness App for Beginners",
    description:
      "Simple workout plans. Zero judgement. A few bucks a month. The gym app that doesn't take itself too seriously.",
    type: "website",
    locale: "en_AU",
    siteName: "Reboot",
  },
  twitter: {
    card: "summary_large_image",
    title: "Reboot - The Workout Planner & Fitness App for Beginners",
    description:
      "Simple workout plans. Zero judgement. A few bucks a month. The gym app that doesn't take itself too seriously.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Reboot",
  applicationCategory: "HealthApplication",
  operatingSystem: "iOS, Android",
  description:
    "Beginner-friendly workout planner and fitness app with simple gym workout plans and progress tracking.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "AUD",
    description: "Free tier available",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.8",
    ratingCount: "2400",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
