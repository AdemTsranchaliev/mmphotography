import Image from "next/image";
import instagram from "@/data/instagram.json";
import { asset } from "@/lib/asset";

export function Instagram() {
  return (
    <section
      id="instagram"
      className="relative overflow-hidden px-5 py-10 sm:px-6 sm:py-16 md:px-10 md:py-24"
    >
      <div className="blob pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(156,160,133,0.28),transparent_70%)] blur-3xl" />
      <div className="blob-delay pointer-events-none absolute -right-16 bottom-0 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(201,181,161,0.35),transparent_70%)] blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <div className="reveal mb-6 flex flex-col gap-5 sm:mb-10 sm:gap-8 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div className="flex min-w-0 items-center gap-3 sm:items-start sm:gap-4 md:items-center">
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full ring-2 ring-coral/50 ring-offset-2 ring-offset-bg sm:h-[4.25rem] sm:w-[4.25rem] sm:ring-offset-4">
              <Image
                src={asset(instagram.profileImage)}
                alt={instagram.name}
                fill
                sizes="68px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0">
              <p className="mb-1 text-[0.7rem] tracking-[0.28em] text-coral uppercase sm:mb-2">
                Social
              </p>
              <h2 className="font-[family-name:var(--font-display)] text-[1.2rem] leading-tight tracking-tight text-ink sm:text-[clamp(2.2rem,5vw,3.8rem)] sm:leading-none sm:tracking-[-0.02em]">
                <a
                  href={instagram.url}
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-brown"
                >
                  @{instagram.handle}
                </a>
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-muted md:text-base">
                {instagram.followers}+ последователи · свежи кадри, задкулисие и
                реални емоции.
              </p>
            </div>
          </div>
          <a href={instagram.url} target="_blank" rel="noreferrer" className="btn-accent w-full sm:w-auto sm:self-start">
            Последвай в IG
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="grid grid-cols-3 gap-1.5 sm:gap-3">
          {instagram.posts.map((post, index) => (
            <a
              key={post.id}
              href={post.href}
              target="_blank"
              rel="noreferrer"
              className="ig-item media-frame reveal group relative aspect-square overflow-hidden"
              style={{ transitionDelay: `${Math.min(index * 55, 320)}ms` }}
            >
              <Image
                src={asset(post.src)}
                alt={post.alt}
                fill
                sizes="(max-width: 640px) 33vw, 33vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent opacity-0 transition duration-400 group-hover:opacity-100" />
              <span className="absolute inset-x-0 bottom-0 translate-y-2 p-4 text-[0.68rem] tracking-[0.16em] text-cream uppercase opacity-0 transition duration-400 group-hover:translate-y-0 group-hover:opacity-100">
                Отвори в Instagram
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
