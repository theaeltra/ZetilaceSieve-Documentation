import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocsShell } from "@/components/docs-shell";
import { docs, getDoc } from "@/content/docs";

type DocsPageProps = { params: Promise<{ slug: string[] }> };

export function generateStaticParams() {
  return docs.map((page) => ({ slug: page.slug.split("/") }));
}

export async function generateMetadata({ params }: DocsPageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getDoc(slug.join("/"));
  return page
    ? { title: page.title, description: page.summary }
    : { title: "Page not found", description: "This documentation page is not available." };
}

export default async function DocumentationPage({ params }: DocsPageProps) {
  const { slug } = await params;
  const page = getDoc(slug.join("/"));
  if (!page) notFound();
  return <DocsShell page={page} />;
}
