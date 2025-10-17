import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Időjárás-ízű koktélok",
  description: "Koktél generátor időjárás és intenzitás alapján – Next.js demó"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hu">
      <body>
        <header className="container">
          <nav className="nav">
            <Link className="brand" href="/">Időjárás-ízű koktélok</Link>
            <div className="links">
              <Link href="/generator">Íz-generátor</Link>
              <Link href="/info">Információ</Link>
            </div>
          </nav>
        </header>
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
