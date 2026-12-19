import type { Metadata } from "next";
import PulsoApp, { type PulsoView } from "@/app/components/pulso-tendencia/PulsoApp";
import Footer from "@/app/components/sections/Footer";
import { pageMetadata } from "@/lib/seo";

const VIEWS: Record<string, { view: PulsoView; title: string }> = {
  acoes: { view: "acoes", title: "Ações — Pulso de Tendência" },
  mercados: { view: "mercados", title: "Mercados — Pulso de Tendência" },
  avisos: { view: "avisos", title: "Avisos — Pulso de Tendência" },
  sinais: { view: "sinais", title: "Sinais — Pulso de Tendência" },
  grafico: { view: "grafico", title: "Gráfico — Pulso de Tendência" },
  crash: { view: "crash", title: "Crash — Pulso de Tendência" },
  coleta: { view: "coleta", title: "Coleta — Pulso de Tendência" },
  eventos: { view: "eventos", title: "Eventos — Pulso de Tendência" },
  config: { view: "config", title: "Config — Pulso de Tendência" },
};

export function generateMetadata({ params }: { params: { view: string } }): Metadata {
  const meta = VIEWS[params.view];
  return pageMetadata({
    title: meta?.title ?? "Pulso de Tendência — Zanvexis",
    description:
      "Trend Pulse: daily trend signals with trigger, stop and target, observation-only blocks, public data with timestamp. No password, no recommendation.",
    path: `/pulso-tendencia/${params.view}`,
  });
}

export default function PulsoViewPage({ params }: { params: { view: string } }) {
  const meta = VIEWS[params.view];
  return (
    <>
      <PulsoApp view={meta?.view ?? "inicio"} notFound={!meta} />
      <Footer />
    </>
  );
}
