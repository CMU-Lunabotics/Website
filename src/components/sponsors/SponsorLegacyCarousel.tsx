'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { LegacySeason } from '@/lib/sponsors-2026';

function isLinked(url: string | undefined): boolean {
  return Boolean(url && url.trim() !== '' && url !== '#');
}

function LegacyCard({ name, logo, url }: { name: string; logo: string; url: string }) {
  const inner = (
    <div className="flex h-24 w-40 shrink-0 items-center justify-center rounded-xl border border-titanium/40 bg-deep-space/70 px-4 sm:h-28 sm:w-48">
      {logo ? (
        <div className="relative h-12 w-full sm:h-14">
          <Image
            src={logo}
            alt={`${name} logo`}
            fill
            className="object-contain"
            sizes="192px"
          />
        </div>
      ) : (
        <span className="text-center text-sm font-semibold tracking-wide text-starlight sm:text-base">
          {name}
        </span>
      )}
    </div>
  );

  if (!isLinked(url)) return inner;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit ${name}`}
      className="rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-supernova"
    >
      {inner}
    </a>
  );
}

export function SponsorLegacyCarousel({ season }: { season: LegacySeason }) {
  const [index, setIndex] = useState(0);
  const count = season.sponsors.length;

  const goPrev = () => setIndex((i) => (i - 1 + count) % count);
  const goNext = () => setIndex((i) => (i + 1) % count);

  const visible = Array.from({ length: Math.min(5, count) }, (_, offset) => {
    return season.sponsors[(index + offset) % count];
  });

  return (
    <div>
      <div className="mb-6 flex items-center gap-4">
        <p className="shrink-0 text-lg font-semibold tracking-wide text-starlight sm:text-xl">
          {season.years}
        </p>
        <span className="h-px flex-1 bg-starlight/30" aria-hidden />
        <p className="shrink-0 text-lg italic tracking-[0.2em] text-starlight sm:text-xl">
          {season.rover}
        </p>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous past sponsor"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-titanium/40 text-xl text-starlight transition hover:border-supernova/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-supernova"
        >
          ‹
        </button>

        <div className="flex min-w-0 flex-1 justify-center gap-3 overflow-hidden">
          {visible.map((sponsor, i) => (
            <div
              key={`${sponsor.name}-${index}-${i}`}
              className={i === 0 ? undefined : i < 3 ? 'hidden sm:block' : 'hidden lg:block'}
            >
              <LegacyCard {...sponsor} />
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next past sponsor"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-titanium/40 text-xl text-starlight transition hover:border-supernova/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-supernova"
        >
          ›
        </button>
      </div>
    </div>
  );
}
