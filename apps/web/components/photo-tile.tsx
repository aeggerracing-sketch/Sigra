import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

type Props = {
  href: string;
  title: string;
  action: string;
  image: StaticImageData;
  alt: string;
};

/** A full-bleed photo card: title and action over the team's photo, the whole tile is the link. */
export function PhotoTile({ href, title, action, image, alt }: Props) {
  return (
    <Link
      href={href}
      className="group relative isolate flex aspect-[16/11] flex-col justify-end overflow-hidden bg-pit p-6 sm:aspect-[3/4]"
    >
      <Image
        src={image}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
        placeholder="blur"
        className="-z-20 object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <span aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-ink/90 via-ink/40 to-transparent" />
      <span className="font-display text-3xl font-bold uppercase leading-none tracking-tight sm:text-4xl">{title}</span>
      <span className="mt-3 inline-flex items-center gap-2 font-display text-lg font-semibold uppercase tracking-wider text-signal">
        {action}
        <svg aria-hidden="true" viewBox="0 0 20 12" className="h-3 w-5 fill-current transition-transform group-hover:translate-x-1">
          <path d="M0 4.5h14V0l6 6-6 6V7.5H0z" />
        </svg>
      </span>
    </Link>
  );
}
