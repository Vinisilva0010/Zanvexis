import type { Metadata } from "next";
import PulsoApp from "@/app/components/pulso-tendencia/PulsoApp";
import Footer from "@/app/components/sections/Footer";
import { pageMetadata } from "@/lib/seo";

export function generateMetadata({ params }: { params: { symbol: string } }): Metadata {
  const symbol = decodeURIComponent(params.symbol);
  return pageMetadata({
    title: `${symbol} — Pulso de Tendência`,
    description: `${symbol}: daily/weekly candles with 8/80 averages, long view and live trend signals. Public data, observation labels, no recommendation.`,
    path: `/pulso-tendencia/mercados/${params.symbol}`,
  });
}

export default function PulsoMercadoPage({ params }: { params: { symbol: string } }) {
  return (
    <>
      <PulsoApp view="mercados" symbol={decodeURIComponent(params.symbol)} />
      <Footer />
    </>
  );
}
