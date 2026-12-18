import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/space-mono/400.css";
import "@fontsource/space-mono/700.css";
import "@fontsource/nunito-sans/400.css";
import "@fontsource/nunito-sans/700.css";
import Header from "@/components/Header";
import "./globals.css";

export const metadata = {
  title: "devcrazyruiz | Full-Stack Developer, Nairobi",
  description: "Portfolio of Ruiz, a full-stack developer building with the MERN stack.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main className="mx-auto max-w-5xl px-5">{children}</main>
        <footer className="mono-label mx-auto max-w-5xl px-5 py-10 opacity-70">
          © {new Date().getFullYear()} devcrazyruiz · Nairobi
        </footer>
      </body>
    </html>
  );
}
