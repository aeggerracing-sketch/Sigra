import Image from "next/image";
import { ButtonLink } from "@/components/button";
import { NewsletterForm } from "@/components/newsletter-form";
import { OwnerMarker } from "@/components/owner-marker";
import { PhotoTile } from "@/components/photo-tile";
import { SectionHeading } from "@/components/section-heading";
import { site } from "@/lib/site";
import alpinestars from "@/public/brand/alpinestars-on-light.png";
import sodiOnDark from "@/public/brand/sodi-on-dark.png";
import sodiOnLight from "@/public/brand/sodi-on-light.png";
import wiredToWin from "@/public/brand/wired-to-win.png";
import driverSuit from "@/public/photos/driver-race-suit.jpg";
import hero from "@/public/photos/hero-drivers-gridded.jpg";
import onTrack from "@/public/photos/on-track-corner.jpg";
import sodiKart from "@/public/photos/sodi-kart-under-tent.jpg";
import teamGroup from "@/public/photos/team-group-trailer.jpg";
import tentWorkshop from "@/public/photos/team-tent-workshop.jpg";
import youngDrivers from "@/public/photos/young-drivers-helmet.jpg";

// All copy here is the team's own, from content-migration/pages/home.md and go-racing.md,
// minus the builder's template text. Gaps are [[OWNER]] markers.

export default function Home() {
  return (
    <>
      {/* Hero: the team's photo edge to edge */}
      <section aria-labelledby="hero-title" className="relative isolate flex min-h-[86svh] items-end overflow-hidden">
        <Image
          src={hero}
          alt="Sigra drivers in helmets and race suits sitting in their karts on the grid, number 26 in front"
          fill
          sizes="100vw"
          placeholder="blur"
          loading="eager"
          fetchPriority="high"
          className="-z-20 object-cover object-[60%_35%]"
        />
        <span aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-asphalt via-asphalt/55 to-ink/10" />
        <div className="container-site pb-14 pt-40 sm:pb-20">
          <p className="font-display text-xl font-semibold uppercase tracking-[0.2em] text-signal sm:text-2xl">
            Race ready. Race SODI.
          </p>
          <h1
            id="hero-title"
            className="mt-3 max-w-4xl font-display text-6xl font-extrabold uppercase leading-[0.88] tracking-tight sm:text-8xl lg:text-9xl"
          >
            Gain the Victory Today
          </h1>
          <p className="mt-6 max-w-xl text-lg text-chalk/90 sm:text-xl">
            Your journey from beginner to karting pro begins here.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <ButtonLink href="/go-racing" arrow>
              Get started racing
            </ButtonLink>
            <ButtonLink href="/sodi" variant="secondary">
              SODI karts
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* What the team does: four tiles */}
      <section aria-labelledby="what-we-do" className="py-20 sm:py-28">
        <div className="container-site">
          <SectionHeading id="what-we-do">Team Sigra</SectionHeading>
          <p className="mt-6 max-w-2xl text-lg text-chalk/90">
            Whether you are looking at buying your first kart or ready to hit the pro-circuit, we are ready to help
            you Gain the Victory!
          </p>
        </div>
        <ul className="mt-12 grid gap-1 sm:grid-cols-2 lg:grid-cols-4">
          <li>
            <PhotoTile
              href="/sodi"
              title="SODI Kart"
              action="Shop now"
              image={sodiKart}
              alt="A young driver in an orange SODI kart under the Sigra team tent, a coach leaning in"
            />
          </li>
          <li>
            <PhotoTile
              href="/go-racing"
              title="Kart and Race Services"
              action="Learn more"
              image={tentWorkshop}
              alt="Inside the team tent: a driver in an orange race suit beside karts on stands"
            />
          </li>
          <li>
            <PhotoTile
              href="/go-racing"
              title="Coaching and Testing"
              action="Get started"
              image={onTrack}
              alt="A driver turning into a corner on track, trees behind"
            />
          </li>
          <li>
            <PhotoTile
              href="/shop"
              title="Apparel and Safety Gear"
              action="Browse"
              image={driverSuit}
              alt="A driver standing in a green race suit with orange trim"
            />
          </li>
        </ul>
      </section>

      {/* SODI dealer band */}
      <section aria-labelledby="sodi-dealer" className="bg-pit py-20 sm:py-28">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Image src={sodiOnDark} alt="SODI Kart Racing" sizes="(min-width: 1024px) 420px, 80vw" className="h-auto w-full max-w-md" />
            <h2 id="sodi-dealer" className="sr-only">
              SODI kart dealer
            </h2>
            <p className="mt-8 max-w-xl text-lg text-chalk/90">
              Sigra Race Development is the exclusive SODI kart dealer and team for the North American Pacific
              Northwest Region. We offer both new and used packages.
            </p>
            <div className="mt-8">
              <ButtonLink href="/sodi" arrow>
                SODI karts
              </ButtonLink>
            </div>
          </div>
          <div>
            <p className="font-display text-lg font-semibold uppercase tracking-[0.2em] text-chalk/80">
              SODI in 2025
            </p>
            <dl className="mt-4 grid gap-px bg-chalk/10 sm:grid-cols-2">
              <div className="bg-pit p-6">
                <dt className="font-display text-2xl font-semibold uppercase tracking-wide text-chalk/90">
                  KZ World Champion
                </dt>
                <dd className="font-display text-8xl font-extrabold leading-none text-signal tabular-nums">2025</dd>
              </div>
              <div className="bg-pit p-6">
                <dt className="font-display text-2xl font-semibold uppercase tracking-wide text-chalk/90">
                  KZ SuperNats Champion
                </dt>
                <dd className="font-display text-8xl font-extrabold leading-none text-signal tabular-nums">2025</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Race with Sigra: team photo edge to edge */}
      <section aria-labelledby="race-with-sigra" className="relative isolate overflow-hidden">
        <Image
          src={teamGroup}
          alt="The Sigra team, drivers and families, gathered around a kart in front of the team trailer"
          fill
          sizes="100vw"
          placeholder="blur"
          className="-z-20 object-cover object-[50%_40%]"
        />
        <span aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-asphalt via-asphalt/85 to-asphalt/20" />
        <div className="container-site py-24 sm:py-36">
          <div className="max-w-xl">
            <SectionHeading id="race-with-sigra">Race with Sigra</SectionHeading>
            <p className="mt-6 text-lg text-chalk/90">
              Join the family! Know exactly where you need to be and get the most out of your race day by reserving a
              spot under the tent. Driving with the team means expert data analysis driven coaching, kart/engine tuning
              guidance, floating mechanic help, pit-spot, towing and team catering on race day.
            </p>
            <div className="mt-8">
              <ButtonLink href="/go-racing" arrow>
                Get started
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* Wired to Win */}
      <section aria-labelledby="wired-to-win" className="bg-navy py-20 sm:py-28">
        <div className="container-site grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <Image src={wiredToWin} alt="" sizes="320px" className="h-auto w-64" />
            <h2
              id="wired-to-win"
              className="mt-6 font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight sm:text-5xl"
            >
              Wired to Win Academy
            </h2>
            <span aria-hidden="true" className="arrow-rule mt-4" />
            <p className="mt-6 max-w-xl text-lg text-chalk/90">
              Premier scholarship driver development program with lightning-fast growth.
            </p>
            <p className="mt-4">
              <OwnerMarker>launch date for Wired to Win (the current site still says &ldquo;Coming 2026&rdquo;)</OwnerMarker>
            </p>
            <div className="mt-8">
              <ButtonLink href="/wired-to-win" variant="secondary" arrow>
                Learn more
              </ButtonLink>
            </div>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden">
            <Image
              src={youngDrivers}
              alt="Two young drivers in race suits, one holding a green helmet, at a photo shoot"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              placeholder="blur"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Partners */}
      <section aria-labelledby="partners" className="bg-paddock py-14 text-ink">
        <div className="container-site flex flex-col items-center gap-8 sm:flex-row sm:justify-between">
          <h2 id="partners" className="font-display text-2xl font-bold uppercase tracking-wide">
            Racing with
          </h2>
          <ul className="flex flex-wrap items-center justify-center gap-x-14 gap-y-8">
            <li>
              <Image src={sodiOnLight} alt="SODI Kart Racing" sizes="220px" className="h-10 w-auto" />
            </li>
            <li>
              <Image src={alpinestars} alt="Alpinestars" sizes="220px" className="h-10 w-auto" />
            </li>
          </ul>
        </div>
      </section>

      {/* Join the crew */}
      <section aria-labelledby="join-the-crew" className="py-20 sm:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading id="join-the-crew">Join the Crew</SectionHeading>
            <p className="mt-6 text-lg text-chalk/90">Get tips, news, and driver development updates.</p>
            <p className="mt-4 text-chalk/90">
              Follow us on Instagram{" "}
              <a href={site.instagram.url} className="font-semibold text-signal underline underline-offset-4 hover:text-chalk">
                {site.instagram.handle}
              </a>
            </p>
          </div>
          <div className="lg:pt-4">
            <NewsletterForm />
          </div>
        </div>
      </section>
    </>
  );
}
