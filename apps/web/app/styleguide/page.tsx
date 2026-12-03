import type { Metadata } from "next";
import Image from "next/image";
import { Button, ButtonLink } from "@/components/button";
import { Field, SelectField, TextAreaField } from "@/components/field";
import { OwnerMarker } from "@/components/owner-marker";
import { PhotoTile } from "@/components/photo-tile";
import { SectionHeading } from "@/components/section-heading";
import { contrastRatio, wcagLevel } from "@/lib/contrast";
import { services } from "@/lib/site";
import { colours, pairings, tokenHex } from "@/lib/tokens";
import logo from "@/public/brand/logo.png";
import kart925 from "@/public/photos/kart-925-mono.jpg";
import onTrack from "@/public/photos/on-track-corner.jpg";

export const metadata: Metadata = {
  title: "Style guide",
  robots: { index: false, follow: false },
};

// Sample laps for the lap-time styles only; not a real session.
const sampleLaps = [
  { lap: 1, time: "1:04.812", gap: "+1.475", out: true },
  { lap: 2, time: "1:03.906", gap: "+0.569" },
  { lap: 3, time: "1:03.337", gap: "best", best: true },
  { lap: 4, time: "1:03.512", gap: "+0.175" },
  { lap: 5, time: "1:03.701", gap: "+0.364" },
];

function Block({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="border-t border-chalk/10 py-16">
      <SectionHeading id={id}>{title}</SectionHeading>
      <div className="mt-10">{children}</div>
    </section>
  );
}

export default function StyleGuide() {
  return (
    <div className="container-site py-16">
      <header className="pb-12">
        <p className="font-display text-xl font-semibold uppercase tracking-[0.2em] text-signal">Design system</p>
        <h1 className="mt-2 font-display text-6xl font-extrabold uppercase leading-[0.9] tracking-tight sm:text-8xl">
          Style guide
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-chalk/90">
          The tokens and components every page uses. Colours come from the Sigra logo and the current site; nothing
          here is invented. Not linked from the site and hidden from search engines.
        </p>
      </header>

      <Block id="sg-logo" title="Logo">
        <div className="grid gap-px bg-chalk/10 sm:grid-cols-2">
          <div className="flex items-center justify-center bg-asphalt p-10">
            <Image src={logo} alt="Sigra Race Development logo on asphalt" sizes="360px" className="h-auto w-72" />
          </div>
          <div className="flex items-center justify-center bg-paddock p-10">
            <Image src={logo} alt="Sigra Race Development logo on the light band" sizes="360px" className="h-auto w-72" />
          </div>
        </div>
        <p className="mt-4 text-sm text-chalk/80">
          Web copy taken from the current site. <OwnerMarker>original vector logo files</OwnerMarker>
        </p>
      </Block>

      <Block id="sg-colour" title="Colour">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {colours.map((c) => (
            <li key={c.name} className="border border-chalk/15">
              <div className="h-24" style={{ backgroundColor: c.hex }} />
              <div className="p-4">
                <p className="font-display text-2xl font-bold uppercase tracking-wide">{c.name}</p>
                <p className="font-display text-lg tabular-nums text-chalk/90">{c.hex}</p>
                <p className="mt-2 text-sm text-chalk/90">{c.role}</p>
                <p className="text-sm text-chalk/80">From: {c.source}</p>
              </div>
            </li>
          ))}
        </ul>
        <h3 className="mt-12 font-display text-3xl font-bold uppercase">Text on background</h3>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pairings.map((p) => {
            const ratio = contrastRatio(tokenHex(p.text), tokenHex(p.background));
            return (
              <li
                key={`${p.text}-${p.background}`}
                className="p-5"
                style={{ backgroundColor: tokenHex(p.background), color: tokenHex(p.text) }}
              >
                <p className="font-display text-2xl font-bold uppercase">{p.use}</p>
                <p className="mt-1 text-sm">
                  {p.text} on {p.background}
                </p>
                <p className="mt-3 font-display text-3xl font-bold tabular-nums">
                  {ratio.toFixed(2)}:1 <span className="text-lg">{wcagLevel(ratio)}</span>
                </p>
              </li>
            );
          })}
        </ul>
      </Block>

      <Block id="sg-type" title="Type">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            <p className="text-sm text-chalk/80">Display: Barlow Condensed, uppercase</p>
            <p className="font-display text-6xl font-extrabold uppercase leading-[0.88] tracking-tight sm:text-8xl">Hero 800</p>
            <p className="font-display text-5xl font-bold uppercase leading-[0.95] tracking-tight sm:text-6xl">Section 700</p>
            <p className="font-display text-4xl font-bold uppercase">Card title 700</p>
            <p className="font-display text-xl font-semibold uppercase tracking-[0.2em] text-signal">Kicker 600</p>
          </div>
          <div className="space-y-6">
            <p className="text-sm text-chalk/80">Body: Montserrat, from the current site</p>
            <p className="text-xl">
              Lead text. Your journey from beginner to karting pro begins here.
            </p>
            <p className="text-base text-chalk/90">
              Body text. Racing isn&apos;t easy, isn&apos;t simple and the trial and error of becoming fast can be
              very expensive. That&apos;s where Sigra Race Development fills the gap.
            </p>
            <p className="text-sm text-chalk/80">Small text for hints, captions and legal lines.</p>
          </div>
        </div>
        <h3 className="mt-14 font-display text-3xl font-bold uppercase">Lap times</h3>
        <p className="mt-2 text-sm text-chalk/80">Sample data to show the styles; not a real session.</p>
        <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div className="bg-pit p-6 sm:p-8">
            <p className="font-display text-lg font-semibold uppercase tracking-[0.2em] text-chalk/80">Best lap</p>
            <p className="font-display text-6xl font-extrabold leading-none tabular-nums text-signal sm:text-9xl">
              1:03.337
            </p>
            <p className="mt-2 font-display text-2xl font-semibold uppercase tabular-nums">Lap 3 · 0.175 ahead of lap 4</p>
          </div>
          <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">Sample lap table</caption>
            <thead>
              <tr className="border-b-2 border-signal font-display text-lg uppercase tracking-wide text-chalk/80">
                <th scope="col" className="py-3 pr-4 font-semibold">Lap</th>
                <th scope="col" className="py-3 pr-4 font-semibold">Time</th>
                <th scope="col" className="py-3 font-semibold">To best</th>
              </tr>
            </thead>
            <tbody className="font-display text-2xl tabular-nums sm:text-3xl">
              {sampleLaps.map((l) => (
                <tr key={l.lap} className={`border-b border-chalk/10 ${l.best ? "text-signal" : ""}`}>
                  <td className="py-3 pr-4 font-semibold">
                    {l.lap}
                    {l.out ? <span className="ml-2 align-middle font-sans text-xs uppercase text-chalk/80">out lap</span> : null}
                  </td>
                  <td className="py-3 pr-4 font-bold">{l.time}</td>
                  <td className="py-3 font-semibold">{l.gap}</td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        </div>
      </Block>

      <Block id="sg-buttons" title="Buttons">
        <div className="flex flex-wrap items-center gap-4">
          <ButtonLink href="/styleguide#sg-buttons" arrow>
            Primary
          </ButtonLink>
          <ButtonLink href="/styleguide#sg-buttons" variant="secondary">
            Secondary
          </ButtonLink>
          <ButtonLink href="/styleguide#sg-buttons" variant="text" arrow>
            Text link
          </ButtonLink>
          <Button disabled>Disabled</Button>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-4 bg-paddock p-6">
          <ButtonLink href="/styleguide#sg-buttons">Primary on light</ButtonLink>
          <ButtonLink href="/styleguide#sg-buttons" variant="dark">
            Outline on light
          </ButtonLink>
        </div>
        <p className="mt-4 text-sm text-chalk/80">
          Square corners on purpose. Every control shows a 3 px orange focus ring when reached by keyboard.
        </p>
      </Block>

      <Block id="sg-forms" title="Forms">
        <form className="grid max-w-3xl gap-6 sm:grid-cols-2" aria-label="Sample form, not connected">
          <Field id="sg-name" label="Full name" autoComplete="name" />
          <Field id="sg-email" label="Email address" type="email" required hint="We reply from the team's address." />
          <Field id="sg-phone" label="Phone number" type="tel" required error="Enter a phone number we can call." defaultValue="503" />
          <SelectField id="sg-service" label="Service" options={services} />
          <TextAreaField id="sg-message" label="Message" className="sm:col-span-2" />
          <div className="sm:col-span-2">
            <Button type="button">Send request</Button>
          </div>
        </form>
      </Block>

      <Block id="sg-cards" title="Cards and photos">
        <ul className="grid gap-1 sm:grid-cols-2 lg:grid-cols-3">
          <li>
            <PhotoTile href="/styleguide#sg-cards" title="Photo tile" action="Action" image={onTrack} alt="A driver turning into a corner on track" />
          </li>
          <li>
            <PhotoTile href="/styleguide#sg-cards" title="Black and white works" action="Action" image={kart925} alt="Kart number 925 on track, black and white" />
          </li>
          <li className="flex flex-col justify-between bg-pit p-6">
            <div>
              <p className="font-display text-lg font-semibold uppercase tracking-[0.2em] text-signal">Service card</p>
              <p className="mt-3 font-display text-4xl font-bold uppercase leading-none">Arrive and Drive</p>
              <p className="mt-4 text-chalk/90">
                No kart? Looking to upgrade? Try a Sodi. We offer top tier race ready day rental packages for practice,
                coaching and racing.
              </p>
            </div>
            <div className="mt-6">
              <ButtonLink href="/styleguide#sg-cards" variant="text" arrow>
                Request this
              </ButtonLink>
            </div>
          </li>
        </ul>
      </Block>

      <Block id="sg-owner" title="Owner markers">
        <p className="max-w-2xl text-chalk/90">
          Where a business fact is missing, pages show a marker instead of invented text. Each one is listed in
          docs/CONTENT_NEEDED.md and must be gone before launch.
        </p>
        <p className="mt-6">
          <OwnerMarker>membership price</OwnerMarker>
        </p>
      </Block>
    </div>
  );
}
