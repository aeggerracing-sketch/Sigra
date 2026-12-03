import Image from "next/image";
import Link from "next/link";
import logo from "@/public/brand/logo.png";
import { mainNav, site } from "@/lib/site";
import { ButtonLink } from "./button";
import { MobileNav } from "./mobile-nav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-chalk/10 bg-asphalt/95 backdrop-blur">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-signal focus:px-4 focus:py-2 focus:font-semibold focus:text-pit"
      >
        Skip to content
      </a>
      <div className="container-site relative flex h-18 items-center justify-between gap-6">
        <Link href="/" className="flex shrink-0 items-center" aria-label={`${site.name}, home`}>
          <Image src={logo} alt="" sizes="140px" className="h-14 w-auto" loading="eager" />
        </Link>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {mainNav.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="font-display text-xl font-semibold uppercase tracking-wide text-chalk/90 hover:text-signal"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="hidden lg:block">
          <ButtonLink href="/contact" className="min-h-11 text-base">
            Contact us
          </ButtonLink>
        </div>
        <MobileNav links={mainNav} />
      </div>
    </header>
  );
}
