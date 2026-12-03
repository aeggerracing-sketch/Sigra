"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import type { NavLink } from "@/lib/site";

export function MobileNav({ links }: { links: readonly NavLink[] }) {
  const [open, setOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex min-h-11 items-center gap-2 rounded-[2px] border-2 border-chalk px-3 font-display text-lg font-semibold uppercase tracking-wider"
      >
        <span aria-hidden="true" className="flex w-5 flex-col gap-1">
          <span className={`h-0.5 bg-current transition-transform ${open ? "translate-y-1.5 rotate-45" : ""}`} />
          <span className={`h-0.5 bg-current ${open ? "opacity-0" : ""}`} />
          <span className={`h-0.5 bg-current transition-transform ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
        </span>
        {open ? "Close" : "Menu"}
      </button>
      <nav
        id={menuId}
        aria-label="Main"
        hidden={!open}
        className="absolute inset-x-0 top-full border-t-2 border-signal bg-pit shadow-2xl"
      >
        <ul className="container-site flex flex-col py-4">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className="block border-b border-chalk/10 py-4 font-display text-3xl font-bold uppercase tracking-tight hover:text-signal"
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li className="pt-6">
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="inline-flex min-h-12 items-center rounded-[2px] bg-signal px-6 font-display text-lg font-semibold uppercase tracking-wider text-pit"
            >
              Contact us
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
