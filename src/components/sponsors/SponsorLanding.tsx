'use client';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { HeroBandScrim } from '@/components/HeroBandScrim';
import { HeroIntro, heroHeadingClass, heroSubheadClass } from '@/components/HeroIntro';
import { getStorageUrl } from '@/lib/supabase';

const headerImage = getStorageUrl('sponsors/header.png');

export function SponsorLanding() {
  return (
    <>
      <section className="hero-band w-full">
        <Image
          src={headerImage}
          alt="Wireframe render of a rover drive module"
          fill
          priority
          className="object-cover opacity-90"
          style={{ objectPosition: 'center center' }}
        />
        {/* Cosmic glow + fade to page background */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 60% 55% at 75% 35%, rgba(51,32,79,0.35) 0%, rgba(196,18,48,0.12) 50%, transparent 75%)',
          }}
          aria-hidden
        />
        <HeroBandScrim />

        <HeroIntro>
            <p className="eyebrow mb-5 flex min-h-5 max-w-full flex-wrap items-center gap-3 tracking-[0.18em] sm:tracking-[0.35em]">
              <span className="hidden h-px w-10 bg-tartan sm:inline-block" aria-hidden />
              Carnegie Mellon Moon Miners
              <span className="hidden h-px w-10 bg-tartan sm:inline-block" aria-hidden />
            </p>
            <h1 className={`${heroHeadingClass} italic`}>Fuel the Mission</h1>
            <p className={heroSubheadClass}>
              The partners making our mission possible.
            </p>
            <Button asChild size="lg" className="mt-10 h-12 px-8 text-lg rounded-none font-semibold">
              <Link href="/donate">Support Us →</Link>
            </Button>
        </HeroIntro>
      </section>
    </>
  );
}
