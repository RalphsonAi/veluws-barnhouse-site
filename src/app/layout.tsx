import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Fraunces } from "next/font/google";
import { site } from "@/content/site";
import { LanguageProvider } from "@/lib/i18n/LanguageContext";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

const serif = Fraunces({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

// Dutch is the site's default/primary language, so the static <head>
// metadata (not reactive to the client-side language toggle) is in Dutch.
export const metadata: Metadata = {
  title: `${site.name} — ${site.tagline.nl}`,
  description: site.description.nl,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="nl" className={`${sans.variable} ${serif.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
