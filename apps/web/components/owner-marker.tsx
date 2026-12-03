import type { ReactNode } from "react";

/**
 * A visible gap the team must fill: a business fact Claude may not invent (CLAUDE.md).
 * Every marker is listed in docs/CONTENT_NEEDED.md; none may remain at launch (K02).
 */
export function OwnerMarker({ children }: { children: ReactNode }) {
  return (
    <span
      data-owner-marker=""
      className="inline-block border-2 border-dashed border-signal bg-pit px-2 py-1 font-sans text-sm font-semibold normal-case tracking-normal text-signal"
    >
      [[OWNER: {children}]]
    </span>
  );
}
