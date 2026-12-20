import summary from "./summary.json";

export type Seal = "guarded" | "elevated" | "high" | "pending";
export type Tier = "executes" | "custody" | "payment" | "adjacent";
export type ControlType =
  | "human-approval"
  | "unsigned-only"
  | "spend-limit"
  | "policy"
  | "dedicated-wallet"
  | "signing-service"
  | "read-only"
  | "unknown";
export type Bilingual = { en: string; pt: string };

export type Inspection = {
  id: string;
  name: string;
  maker: string;
  networks: string[];
  category: string;
  seal: Seal;
  depth: number;
  checkedAt: string;
  rawPrivateKey: boolean | null;
  spendLimitDocumented: boolean | null;
  custody: Bilingual;
  signing: Bilingual;
  guardrail: Bilingual;
  verdict: Bilingual;
  source: string;
};

export type McpRecord = {
  id: string;
  name: string;
  maker: string | null;
  description: string;
  registryName: string | null;
  repo: string | null;
  packageName: string | null;
  version: string | null;
  website: string | null;
  updatedAt: string | null;
  tier: Tier;
  category: string;
  networks: string[];
  actions: string[];
  sources: { kind: string; url: string }[];
  stars?: number | null;
  status: "inspected" | "discovered";
  seal: Seal;
  curated?: boolean;
  popularity?: number | null;
  controlTypes?: ControlType[];
  evidence?: {
    kind: "automated-evidence-scan";
    custody: string;
    controlType?: ControlType;
    controlTypes?: ControlType[];
    checkedDate: string;
    url: string;
    snippet: string | null;
    guardSnippet: string | null;
  } | null;
  inspection: (Inspection & { kind?: "human" }) | null;
  firstSeenAt?: string;
  lastSeenAt?: string;
  missingSince?: string | null;
  stale?: boolean;
};

export type McpSummary = {
  generatedAt: string;
  schedule: string;
  honesty: string;
  sources: {
    kind: string;
    label: string;
    queriedAt: string;
    found: number;
    kept: number;
    error: string | null;
    partial?: boolean;
  }[];
  coverage: {
    total: number;
    inspected: number;
    discovered: number;
    executes: number;
    custody: number;
    payment: number;
    adjacent: number;
    missing: number;
    seals: Record<Seal, number>;
    curated: { total: number; inspected: number; pending: number };
    humanInspected: number;
    controlTypes?: Record<ControlType, number>;
    rawPrivateKeyAmongInspected: number;
    spendLimitDocumentedAmongInspected: number;
    networks: Record<string, number>;
    categories: Record<string, number>;
  };
  recentChanges: { at: string; type: string; id?: string; name?: string; count?: number }[];
  featuredRecords: McpRecord[];
  fullRegistryUrl: string;
};

export const SUMMARY = summary as unknown as McpSummary;
export const GENERATED_AT = SUMMARY.generatedAt;
