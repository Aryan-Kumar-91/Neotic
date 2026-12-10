import { describe, it, expect, beforeEach } from "vitest";
import { applyRouteMetadata, getRouteMetadata, ROUTE_METADATA } from "@/lib/routeMetadata";

describe("routeMetadata", () => {
  beforeEach(() => {
    document.head.innerHTML = "";
    document.title = "";
  });

  it("resolves distinct metadata for all app routes", () => {
    const paths = ["/", "/login", "/collab/room-42", "/reasoning", "/privacy"];
    const descriptions = new Set<string>();

    for (const path of paths) {
      const meta = getRouteMetadata(path);
      expect(meta.title.length).toBeGreaterThan(0);
      expect(meta.description.length).toBeGreaterThan(20);
      descriptions.add(meta.description);
    }

    expect(descriptions.size).toBe(ROUTE_METADATA.length);
  });

  it("falls back to default metadata for unknown routes", () => {
    expect(getRouteMetadata("/nonexistent-route")).toEqual(getRouteMetadata("/"));
  });

  it("applies title, meta description, and Open Graph tags to document.head", () => {
    const meta = getRouteMetadata("/privacy");
    applyRouteMetadata(meta);

    expect(document.title).toBe(meta.title);
    expect(document.head.querySelector('meta[name="description"]')?.getAttribute("content")).toBe(
      meta.description,
    );
    expect(document.head.querySelector('meta[property="og:title"]')?.getAttribute("content")).toBe(
      meta.title,
    );
    expect(
      document.head.querySelector('meta[property="og:description"]')?.getAttribute("content"),
    ).toBe(meta.description);
    expect(document.head.querySelector('meta[name="twitter:title"]')?.getAttribute("content")).toBe(
      meta.title,
    );
    expect(
      document.head.querySelector('meta[name="twitter:description"]')?.getAttribute("content"),
    ).toBe(meta.description);
  });
});
