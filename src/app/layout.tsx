import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ThemeProvider from "@/components/ThemeProvider";
import ScrollToTop from "@/components/ScrollToTop";

export const metadata: Metadata = {
  title: {
    default: "AdhritVerse — Secure Digital Product Engineering Agency",
    template: "%s | AdhritVerse",
  },
  description:
    "AdhritVerse is a cybersecurity-first digital engineering agency delivering scalable web platforms, AI-powered systems, blockchain solutions and growth-focused digital experiences for startups and businesses.",
  keywords: [
    "digital product engineering",
    "secure web development agency",
    "AI development services",
    "blockchain development company",
    "cybersecurity engineering services",
    "SaaS development",
    "technical SEO optimization",
  ],
  authors: [{ name: "AdhritVerse" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "AdhritVerse",
    title: "AdhritVerse — Secure Digital Product Engineering Agency",
    description:
      "Cybersecurity-first digital engineering for AI, Web3 & modern businesses.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('adhritverse-theme');
                  if (!theme) {
                    theme = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
                  }
                  document.documentElement.setAttribute('data-theme', theme);
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body>
        <ThemeProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <ScrollToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
