import Image from "next/image";
import Link from "next/link";
import logo from "@/public/brand/logo.png";
import { mainNav, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t-4 border-signal bg-pit">
      <div className="container-site grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Image src={logo} alt={site.name} sizes="180px" className="h-20 w-auto" />
          <p className="mt-6 max-w-sm text-chalk/80">
            Kart racing team, coaching and SODI kart dealer. {site.tagline}.
          </p>
        </div>
        <nav aria-label="Footer">
          <h2 className="font-display text-xl font-bold uppercase tracking-wide text-signal">Explore</h2>
          <ul className="mt-4 space-y-2">
            {mainNav.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-signal">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="font-display text-xl font-bold uppercase tracking-wide text-signal">Contact</h2>
          <p className="mt-4 text-chalk/80">Questions? Reach out anytime, we&apos;re here.</p>
          <ul className="mt-4 space-y-2">
            <li>
              <a href={`mailto:${site.email}`} className="break-all hover:text-signal">
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.phoneHref} className="hover:text-signal">
                {site.phone}
              </a>
            </li>
            <li>
              <a href={site.instagram.url} className="hover:text-signal">
                Instagram {site.instagram.handle}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-chalk/10">
        <p className="container-site py-6 text-sm text-chalk/80">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
