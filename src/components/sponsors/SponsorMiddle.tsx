'use client';

import Image from 'next/image';
import Link from 'next/link';
import { getStorageUrl } from '@/lib/supabase';
import {
  LEGACY_SEASONS,
  SPONSOR_TIERS_2026,
  getSponsorshipPacketUrl,
  type SponsorEntry,
} from '@/lib/sponsors-2026';
import { SponsorLegacyCarousel } from '@/components/sponsors/SponsorLegacyCarousel';

const topLeftImg = '/images/rover-sponsor-decals.jpg';
const bottomRightImg = '/images/clean-room-crew-arena.jpg';
const topRightImg = getStorageUrl('sponsors/topright.png');
const bottomLeftImg = getStorageUrl('sponsors/bottomleft.png');

function isLinked(url: string | undefined): boolean {
  return Boolean(url && url.trim() !== '' && url !== '#');
}

function TierDivider({ name }: { name: string }) {
  return (
    <div className="mb-8 flex items-center gap-4">
      <span className="h-px flex-1 bg-tartan/80" aria-hidden />
      <h3 className="shrink-0 text-sm font-semibold uppercase tracking-[0.28em] text-tartan sm:text-base">
        {name}
      </h3>
      <span className="h-px flex-1 bg-tartan/80" aria-hidden />
    </div>
  );
}

function SponsorLogo({
  sponsor,
  featured = false,
}: {
  sponsor: SponsorEntry;
  featured?: boolean;
}) {
  const image = (
    <div
      className={`relative mx-auto w-full ${
        sponsor.scaleClass ?? (featured ? 'h-24 md:h-28' : 'h-16 md:h-20')
      }`}
    >
      <Image
        src={sponsor.logo}
        alt={`${sponsor.name} logo`}
        fill
        className="object-contain"
        sizes={featured ? '(min-width: 768px) 420px, 80vw' : '(min-width: 1024px) 220px, 45vw'}
      />
    </div>
  );

  const className =
    'block rounded-sm transition-opacity hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-supernova';

  if (!isLinked(sponsor.url)) {
    return <div className={className}>{image}</div>;
  }

  return (
    <a
      href={sponsor.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit ${sponsor.name}`}
      className={className}
    >
      {image}
    </a>
  );
}

export default function SponsorMiddle() {
  const builder = SPONSOR_TIERS_2026.find((tier) => tier.name === 'BUILDER');
  const orbiter = SPONSOR_TIERS_2026.find((tier) => tier.name === 'ORBITER');
  const launcher = SPONSOR_TIERS_2026.find((tier) => tier.name === 'LAUNCHER');
  const friends = SPONSOR_TIERS_2026.find((tier) => tier.name === 'FRIENDS OF CM3');
  const launcherLead = launcher?.sponsors.slice(0, 12) ?? [];
  const launcherTail = launcher?.sponsors.slice(12) ?? [];
  const packetUrl = getSponsorshipPacketUrl();

  return (
    <>
      <section className="w-full py-16 text-starlight">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-12 h-px w-full bg-tartan" aria-hidden />
          <h2 className="mb-12 text-center text-3xl font-semibold uppercase tracking-[0.18em] text-starlight sm:text-4xl">
            2026–2027 Sponsors
          </h2>

          {builder && (
            <div className="mb-14">
              <TierDivider name={builder.name} />
              <div className="mx-auto max-w-md">
                <SponsorLogo sponsor={builder.sponsors[0]} featured />
              </div>
            </div>
          )}

          {orbiter && (
            <div className="mb-14">
              <TierDivider name={orbiter.name} />
              <div className="mx-auto max-w-md">
                <SponsorLogo sponsor={orbiter.sponsors[0]} featured />
              </div>
            </div>
          )}

          {launcher && (
            <div className="mb-14">
              <TierDivider name={launcher.name} />
              <ul className="grid list-none grid-cols-2 gap-x-6 gap-y-10 p-0 lg:grid-cols-4">
                {launcherLead.map((sponsor) => (
                  <li key={sponsor.name}>
                    <SponsorLogo sponsor={sponsor} />
                  </li>
                ))}
              </ul>
              <ul className="mt-10 flex list-none flex-wrap justify-center gap-x-6 gap-y-10 p-0">
                {launcherTail.map((sponsor) => (
                  <li key={sponsor.name} className="w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)]">
                    <SponsorLogo sponsor={sponsor} />
                  </li>
                ))}
              </ul>
            </div>
          )}

          {friends && (
            <div className="mb-4">
              <TierDivider name={friends.name} />
              <div className="flex flex-col items-center justify-center gap-8 sm:flex-row sm:gap-0">
                <div className="w-full max-w-xs sm:px-10">
                  <SponsorLogo sponsor={friends.sponsors[0]} featured />
                </div>
                <span className="hidden h-16 w-px bg-tartan sm:block" aria-hidden />
                <div className="w-full max-w-xs sm:px-10">
                  <SponsorLogo sponsor={friends.sponsors[1]} featured />
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="w-full py-14 text-starlight">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <div className="mb-10 h-px w-full bg-tartan" aria-hidden />
          <h2 className="text-3xl font-semibold uppercase tracking-[0.16em] sm:text-4xl">
            Become a Sponsor
          </h2>
          <p className="mt-3 text-base text-moon-dust sm:text-lg">
            Help us build the next generation of lunar robotics.
          </p>
          <a
            href={packetUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center rounded-full bg-tartan px-7 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-starlight transition-colors hover:bg-supernova focus:outline-none focus-visible:ring-2 focus-visible:ring-supernova"
          >
            View Sponsorship Packet →
          </a>
          <div className="mt-10 h-px w-full bg-starlight/25" aria-hidden />
        </div>
      </section>

      <section className="w-full py-14 text-starlight">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-semibold uppercase tracking-[0.16em] sm:text-4xl">
              Our Legacy of Support
            </h2>
            <p className="mt-3 text-base text-moon-dust sm:text-lg">
              Recognizing the partners who have supported our journey.
            </p>
          </div>
          {LEGACY_SEASONS.map((season) => (
            <SponsorLegacyCarousel key={season.years} season={season} />
          ))}
        </div>
      </section>

      {/* WHY SPONSOR US */}
      <section className="w-full py-12">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-starlight text-4xl md:text-4xl font-semibold mb-6">
            Why Sponsor Us?
          </h2>
          <p className="text-moon-dust text-lg md:text-xl leading-relaxed">
            Building robots for the Moon takes more than great tech—it’s about the drive to test, learn, and adapt faster than the competition.
            We value hands-on execution, rapid iteration, and a willingness to push boundaries.
            Every experiment, every lesson learned, brings us closer to success.
       
          </p>
        </div>
      </section>

      {/* IMAGE GRID SECTION */}
      <section className="w-full text-starlight py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-12 gap-6 items-stretch mb-8">
            <div className="col-span-12 md:col-span-4">
              <div
                className="relative w-full h-[320px] md:h-[360px] overflow-hidden border border-titanium/30"
                style={{ clipPath: 'polygon(32px 0, 100% 0, 100% calc(100% - 32px), calc(100% - 32px) 100%, 0 100%, 0 32px)' }}
              >
                <Image src={topLeftImg} alt="Sponsor decals on the rover chassis" fill className="object-cover" priority />
              </div>
            </div>
            <div className="col-span-12 md:col-span-8">
              <div
                className="relative w-full min-h-[320px] md:min-h-[360px] overflow-hidden"
                style={{ background: 'linear-gradient(135deg,#151426 0%,#33204F 55%,rgba(196,18,48,0.65) 100%)' }}
              >
                <Image src={topRightImg} alt="Support Our Team graphic" fill quality={100} className="object-cover opacity-95" priority />
                {/* Recolor the baked-in blue artwork toward cosmic plum */}
                <div className="absolute inset-0 pointer-events-none" style={{ background: '#33204F', mixBlendMode: 'color' }} aria-hidden />
                <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(135deg, rgba(21,20,38,0.5) 0%, rgba(51,32,79,0.35) 55%, rgba(196,18,48,0.4) 100%)' }} aria-hidden />
                <div className="relative z-10 h-full flex items-center">
                  <div className="max-w-3xl px-6 py-8 md:pl-12 md:pr-6">
                    <h3 className="text-4xl md:text-5xl font-semibold text-starlight drop-shadow-lg">Support Our Team</h3>
                    <p className="text-starlight/85 mt-4 text-base md:text-lg max-w-xl leading-relaxed">
                      Support the mission to design, manufacture, and deploy field-ready lunar robotics as we represent Carnegie Mellon University on the national stage at NASA Lunabotics.
                    </p>
                    <Link href="/about" className="inline-block mt-6 bg-tartan text-starlight font-semibold px-6 py-3 rounded-none hover:bg-supernova transition-all duration-200">
                      Learn more about our mission →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-6 items-stretch">
            <div className="col-span-12 lg:col-span-8">
              <div
                className="relative w-full min-h-[320px] overflow-hidden border border-dashed border-titanium/50"
                style={{ background: 'linear-gradient(180deg, rgba(21,20,38,0.95), rgba(9,10,18,0.95))' }}
              >
                <div className="absolute inset-0 opacity-20 pointer-events-none">
                  <Image src={bottomLeftImg} alt="" aria-hidden fill className="object-cover" style={{ objectPosition: 'center' }} />
                </div>
                <div className="relative z-10 h-full flex items-center">
                  <div className="px-6 md:px-12 py-8 max-w-3xl">
                    <h3 className="text-4xl md:text-5xl font-semibold text-starlight leading-tight mb-6">What We Can Offer</h3>
                    <div className="mb-6 grid gap-4 sm:grid-cols-3">
                      {[
                        { title: 'Visibility', body: 'Logo placement, newsletters, and a place in the season’s story.' },
                        { title: 'Recruiting', body: 'Time with students who design, build, and ship a field robot.' },
                        { title: 'In-kind', body: 'Parts, software, and shop time that go straight onto the rover.' },
                      ].map((item) => (
                        <div
                          key={item.title}
                          className="border border-dotted border-titanium/40 bg-void/40 p-4"
                          style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 16px 100%, 0 calc(100% - 16px))' }}
                        >
                          <p className="text-sm font-bold uppercase tracking-[0.16em] text-starlight">{item.title}</p>
                          <p className="mt-2 text-sm leading-relaxed text-moon-dust">{item.body}</p>
                        </div>
                      ))}
                    </div>
                    <Link href="mailto:moonminers@cmu.edu" className="inline-block border border-titanium/50 text-starlight px-6 py-3 rounded-none bg-transparent hover:border-supernova/70 hover:bg-supernova/10 transition-all duration-200">
                      Contact Us →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-span-12 lg:col-span-4">
              <div
                className="relative w-full h-[320px] overflow-hidden border border-titanium/30"
                style={{ clipPath: 'polygon(0 0, calc(100% - 32px) 0, 100% 32px, 100% 100%, 32px 100%, 0 calc(100% - 32px))' }}
              >
                <Image src={bottomRightImg} alt="Pit crew in clean-room suits at the competition arena" fill className="object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
