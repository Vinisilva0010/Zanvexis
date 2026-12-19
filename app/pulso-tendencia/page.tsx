import type { Metadata } from "next";
import PulsoApp from "@/app/components/pulso-tendencia/PulsoApp";
import Footer from "@/app/components/sections/Footer";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Pulso de Tendência — sinais diários de tendência",
  description:
    "Trend Pulse: daily trend signals with trigger, stop, target and the next-open limit rule, plus observation-only crash, collection and events. Public, no password, data timestamp on the page.",
  path: "/pulso-tendencia",
});

export default function PulsoTendenciaPage() {
  return (
    <>
      <PulsoApp view="inicio" />
      <Footer />
    </>
  );
}
