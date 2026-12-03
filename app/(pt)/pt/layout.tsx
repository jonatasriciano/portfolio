import { Analytics } from "@vercel/analytics/next";
import { fontVars } from "@/lib/fonts";
import { buildMetadata } from "@/lib/metadata";
import "../../globals.css";

export const metadata = buildMetadata("pt");
export { viewport } from "@/lib/metadata";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={fontVars}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
