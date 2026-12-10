import { matchPath } from "react-router-dom";

export interface RouteMeta {
  pattern: string;
  title: string;
  description: string;
}

const DEFAULT_META: Omit<RouteMeta, "pattern"> = {
  title: "Neotic AI Reasoning Platform",
  description:
    "Interactive Chain-of-Thought AI reasoning workspace with real-time RAG visualization, knowledge library uploads, and reasoning DAG exploration.",
};

export const ROUTE_METADATA: RouteMeta[] = [
  {
    pattern: "/",
    ...DEFAULT_META,
  },
  {
    pattern: "/login",
    title: "Sign In | Neotic",
    description:
      "Sign in or create a Neotic account using email, Google, GitHub, or multi-factor authentication to sync your AI reasoning sessions.",
  },
  {
    pattern: "/collab/:roomId",
    title: "Collaborative Reasoning Room | Neotic",
    description:
      "Collaborate in real time with teammates on shared AI prompts, Chain-of-Thought reasoning graphs, and live responses in Neotic.",
  },
  {
    pattern: "/reasoning",
    title: "Reasoning Graph | Neotic",
    description:
      "Explore step-by-step Chain-of-Thought AI reasoning visually as an interactive React Flow Directed Acyclic Graph.",
  },
  {
    pattern: "/privacy",
    title: "Privacy Policy | Neotic",
    description:
      "Privacy policy and data handling details for Neotic, covering session isolation, anonymized telemetry, and ephemeral Redis caching.",
  },
];

export function getRouteMetadata(pathname: string): { title: string; description: string } {
  for (const entry of ROUTE_METADATA) {
    if (matchPath({ path: entry.pattern, end: true }, pathname)) {
      return { title: entry.title, description: entry.description };
    }
  }
  return DEFAULT_META;
}

function upsertMetaTag(attr: "name" | "property", key: string, content: string): void {
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

export function applyRouteMetadata(meta: { title: string; description: string }): void {
  document.title = meta.title;
  upsertMetaTag("name", "description", meta.description);
  upsertMetaTag("property", "og:title", meta.title);
  upsertMetaTag("property", "og:description", meta.description);
  upsertMetaTag("name", "twitter:title", meta.title);
  upsertMetaTag("name", "twitter:description", meta.description);
}
