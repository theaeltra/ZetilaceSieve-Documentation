import type { Metadata } from "next";
import { DocsShell } from "@/components/docs-shell";
import { getDoc } from "@/content/docs";

export const metadata: Metadata = {
  title: "Getting started",
  description: "Install Zetilace Sieve, run a first local scan, and follow evidence into the next question.",
};

export default function DocsIndexPage() {
  const page = getDoc("getting-started");
  if (!page) throw new Error("The Getting started page is missing from the docs manifest.");
  return <DocsShell page={page} />;
}
