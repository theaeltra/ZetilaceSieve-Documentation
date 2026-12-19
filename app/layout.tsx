import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const themeBootstrap = `try{var s=localStorage.getItem("zetilace-theme");var t=s==="light"||s==="dark"?s:(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="light"}`;

export const metadata: Metadata = {
  title: {
    default: "Zetilace Sieve Documentation",
    template: "%s — Zetilace Sieve",
  },
  description: "Documentation for Zetilace Sieve, a local-first dependency graph and source usage analysis tool for TypeScript and JavaScript.",
  applicationName: "Zetilace Sieve Documentation",
  openGraph: {
    title: "Zetilace Sieve Documentation",
    description: "Evidence-led dependency intelligence for TypeScript and JavaScript.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
      </head>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
