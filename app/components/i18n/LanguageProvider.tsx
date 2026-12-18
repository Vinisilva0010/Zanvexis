"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePathname } from "next/navigation";
import { PT, type Lang } from "@/lib/i18n";

const STORAGE_KEY = "zanvexis-lang";

const LanguageContext = createContext<{
  lang: Lang;
  setLang: (lang: Lang) => void;
}>({ lang: "en", setLang: () => {} });

export function useLanguage() {
  return useContext(LanguageContext);
}

const ATTRS = ["placeholder", "aria-label", "title", "alt"] as const;
const SKIP_TAGS = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "CODE", "PRE", "TEXTAREA"]);

function normalize(value: string) {
  return value.replace(/\s+/g, " ").trim();
}

const MONTHS: Record<string, string> = {
  January: "janeiro", February: "fevereiro", March: "março", April: "abril",
  May: "maio", June: "junho", July: "julho", August: "agosto",
  September: "setembro", October: "outubro", November: "novembro", December: "dezembro",
  Jan: "jan", Feb: "fev", Mar: "mar", Apr: "abr", Jun: "jun", Jul: "jul",
  Aug: "ago", Sep: "set", Oct: "out", Nov: "nov", Dec: "dez",
};

function translateDynamic(text: string): string | null {
  const minRead = text.match(/^(\d+)\s*min read$/i);
  if (minRead) return `${minRead[1]} min de leitura`;
  const date = text.match(
    /^(January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\.?\s+(\d{1,2}),?\s+(\d{4})$/
  );
  if (date) return `${date[2]} de ${MONTHS[date[1]]} de ${date[3]}`;
  return null;
}

export default function LanguageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [lang, setLangState] = useState<Lang>("en");
  const pathname = usePathname();
  const originals = useRef(new WeakMap<Text, string>());
  const applied = useRef(new WeakMap<Text, string>());
  const attrOriginals = useRef(new WeakMap<Element, Map<string, string>>());
  const applying = useRef(false);

  // Preferência salva (localStorage + cookie). Padrão: inglês, como o site já era.
  useEffect(() => {
    try {
      const saved =
        window.localStorage.getItem(STORAGE_KEY) ||
        document.cookie.match(/(?:^|;\s*)zanvexis-lang=(pt|en)/)?.[1];
      if (saved === "pt" || saved === "en") setLangState(saved);
    } catch {
      /* storage indisponível: mantém inglês */
    }
  }, []);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      document.cookie = `${STORAGE_KEY}=${next}; path=/; max-age=31536000; samesite=lax`;
    } catch {
      /* sem persistência, troca vale para a sessão */
    }
  }, []);

  const apply = useCallback(() => {
    if (applying.current) return;
    applying.current = true;
    try {
      document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
      // Conteúdo longo dos posts do blog fica no idioma original por enquanto;
      // o chrome (header, navegação, relacionados) traduz normalmente.
      const isBlogPost = /^\/blog\/.+/.test(window.location.pathname);

      const walker = document.createTreeWalker(
        document.body,
        NodeFilter.SHOW_TEXT,
        {
          acceptNode(node) {
            const parent = node.parentElement;
            if (!parent || SKIP_TAGS.has(parent.tagName)) return NodeFilter.FILTER_REJECT;
            if (parent.closest("[data-no-translate]")) return NodeFilter.FILTER_REJECT;
            if (isBlogPost && parent.closest("article")) return NodeFilter.FILTER_REJECT;
            return NodeFilter.FILTER_ACCEPT;
          },
        }
      );

      const nodes: Text[] = [];
      let current: Node | null;
      while ((current = walker.nextNode())) nodes.push(current as Text);

      for (const node of nodes) {
        const currentValue = node.nodeValue ?? "";
        // Se o React trocou o texto por algo novo (não foi a nossa tradução),
        // esse novo valor vira o original.
        if (applied.current.get(node) !== currentValue) {
          originals.current.set(node, currentValue);
        }
        const original = originals.current.get(node) ?? currentValue;
        const key = normalize(original);
        if (!key) continue;
        let next = original;
        if (lang === "pt") {
          const translated = PT[key] ?? translateDynamic(key);
          if (translated) {
            const lead = original.match(/^\s*/)?.[0] ?? "";
            const trail = original.match(/\s*$/)?.[0] ?? "";
            next = `${lead}${translated}${trail}`;
          }
        }
        if (node.nodeValue !== next) node.nodeValue = next;
        applied.current.set(node, next);
      }

      // Atributos visíveis/acessíveis
      document
        .querySelectorAll("[placeholder],[aria-label],[title],[alt]")
        .forEach((el) => {
          if (el.closest("[data-no-translate]")) return;
          let store = attrOriginals.current.get(el);
          if (!store) {
            store = new Map();
            attrOriginals.current.set(el, store);
          }
          for (const attr of ATTRS) {
            const value = el.getAttribute(attr);
            if (!value) continue;
            if (!store.has(attr)) store.set(attr, value);
            const original = store.get(attr)!;
            const key = normalize(original);
            const next =
              lang === "pt" && PT[key] ? PT[key] : original;
            if (value !== next) el.setAttribute(attr, next);
          }
        });
    } finally {
      applying.current = false;
    }
  }, [lang]);

  useEffect(() => {
    apply();
    // Reaplica quando o React renderiza conteúdo novo (troca de rota, menus, estados).
    // Com throttle: animações/tickers mudam texto sem parar e não podem
    // disparar uma varredura completa a cada mutação.
    let scheduled = false;
    const observer = new MutationObserver(() => {
      if (scheduled) return;
      scheduled = true;
      window.setTimeout(() => {
        scheduled = false;
        apply();
      }, 200);
    });
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
    });
    const timers = [50, 300, 1000].map((ms) => window.setTimeout(apply, ms));
    return () => {
      observer.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [apply, pathname]);

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}
