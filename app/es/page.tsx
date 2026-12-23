import type { Metadata } from "next";
import Workspace from "@/components/Workspace";
import { localizedMetadata } from "@/lib/seo";

export const metadata: Metadata = localizedMetadata("es");

export default function SpanishPage() {
  return <Workspace />;
}
