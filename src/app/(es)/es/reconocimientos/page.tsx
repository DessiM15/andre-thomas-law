import type { Metadata } from "next";
import AwardsView from "@/views/AwardsView";
import { pageMetadata } from "@/views/meta";
import { recognition } from "@/lib/awards";

const p = recognition.es.page;

/** Absolute: the title already names the attorney, so the firm suffix is left off. */
export const metadata: Metadata = pageMetadata("es", "awards", p, {
  title: { absolute: p.title },
});

export default function Page() {
  return <AwardsView lang="es" />;
}
