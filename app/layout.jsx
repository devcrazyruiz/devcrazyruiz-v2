import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/space-mono/400.css";
import "@fontsource/space-mono/700.css";
import "@fontsource/nunito-sans/400.css";
import "@fontsource/nunito-sans/700.css";
import Header from "@/components/Header";
import { site } from "@/lib/site";
import "./globals.css";

const title = `${site.name} | Full-Stack Developer in Nairobi, Kenya`;

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description: site.description,
  keywords: [
    "full-stack developer Nairobi",
    "web developer Kenya",
    "MERN stack developer",
    "freelance web developer Nairobi",
    "React developer Kenya",
  ],
  authors: [{ name: site.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title,
    description: site.description,
    locale: "en_KE",
  },
  twitter: { card: "summary_large_image", title, description: site.description },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  jobTitle: "Full-Stack Developer",
  description: site.description,
  address: { "@type": "PostalAddress", addressLocality: "Nairobi", addressCountry: "KE" },
  knowsAbout: ["MongoDB", "Express", "React", "Node.js", "Next.js", "Tailwind CSS"],
  sameAs: [site.github],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main className="mx-auto max-w-5xl px-5">{children}</main>
        <footer className="mono-label mx-auto max-w-5xl px-5 py-10 opacity-70">
          © 2026 {site.name} · Nairobi
        </footer>
      </body>
    </html>
  );
}
