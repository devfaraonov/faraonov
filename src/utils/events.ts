import { scrollToId } from "@/hooks/useActiveSection";
import type { TechId } from "@/data/technologies";

export const OPEN_TECH_EVENT = "faraonov:open-tech";
export const SELECT_SNIPPET_EVENT = "faraonov:select-snippet";

/** Hero chips → scroll to the Technologies section and open that language's panel. */
export function openTech(id: TechId) {
  scrollToId("technologies");
  window.setTimeout(
    () => window.dispatchEvent(new CustomEvent<TechId>(OPEN_TECH_EVENT, { detail: id })),
    650,
  );
}

/** Technology panel → jump to the editor with that language selected. */
export function showInEditor(id: TechId) {
  scrollToId("code");
  window.dispatchEvent(new CustomEvent<TechId>(SELECT_SNIPPET_EVENT, { detail: id }));
}
