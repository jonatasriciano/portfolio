import type { Metadata } from "next";
import { fontVars } from "@/lib/fonts";
import { en } from "@/content/en";
import { pt } from "@/content/pt";
import "./globals.css";

export const metadata: Metadata = {
  title: "404 · Jonatas Silveira",
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontVars}>
      <body className="grid min-h-dvh place-items-center bg-night p-6 text-white">
        <main className="max-w-md text-center">
          <p className="font-mono text-sm text-night-muted">404</p>
          <h1 className="mt-2 font-display text-5xl">{en.notFound.title}</h1>
          <p lang="pt-BR" className="mt-2 text-night-muted">{pt.notFound.title}</p>
          <p className="mt-8 flex justify-center gap-6">
            <a className="underline underline-offset-4" href="/">{en.notFound.back}</a>
            <a lang="pt-BR" className="underline underline-offset-4" href="/pt">{pt.notFound.back}</a>
          </p>
        </main>
      </body>
    </html>
  );
}
