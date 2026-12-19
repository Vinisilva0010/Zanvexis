import type { Metadata } from "next";
import PulsoApp from "@/app/components/pulso-tendencia/PulsoApp";
import Footer from "@/app/components/sections/Footer";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Pulso de Tendência (Trend Pulse) — Daily Trend Signals",
  description:
    "Pulso de Tendência (Trend Pulse) by Zanvexis: daily trend signals with trigger, stop, target and the next-open limit rule, plus observation-only crash, collection and events. Public, no password, data timestamp on the page. Not a buy or sell recommendation.",
  path: "/pulso-tendencia",
  keywords: ["Pulso de Tendência", "Trend Pulse", "daily trend signals", "trend pullback", "crypto and stock trend tool", "Zanvexis"],
});

export default function PulsoTendenciaPage() {
  return (
    <>
      <PulsoApp view="inicio" />
      <Footer />
    </>
  );
}
