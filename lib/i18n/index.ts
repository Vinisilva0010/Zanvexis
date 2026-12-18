import { dict0 } from "./dict0";
import { dict1 } from "./dict1";
import { dict2 } from "./dict2";
import { dict3 } from "./dict3";
import { dict4 } from "./dict4";
import { dict5 } from "./dict5";
import { extra } from "./extra";

export type Lang = "en" | "pt";

/**
 * Dicionário central EN -> PT-BR.
 * Chave: texto original em inglês exatamente como renderizado (espaços normalizados).
 * Para traduzir texto novo: adicione a entrada em extra.ts (ou no dict da área).
 * Texto sem entrada permanece em inglês (fallback seguro, nunca quebra a página).
 */
export const PT: Record<string, string> = {
  ...dict0,
  ...dict1,
  ...dict2,
  ...dict3,
  ...dict4,
  ...dict5,
  ...extra,
};
