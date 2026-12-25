import { getStorageUrl } from '@/lib/supabase';
import type { MarqueeSponsor } from '@/lib/content';

export type SponsorEntry = {
  name: string;
  logo: string;
  url: string;
  /** Optical height so wide wordmarks and stacked marks sit at a similar visual weight. */
  scaleClass?: string;
};

export type SponsorTier2026 = {
  name: string;
  sponsors: SponsorEntry[];
};

export const SPONSORSHIP_PACKET_STORAGE_PATH = 'sponsors/sponsorship-packet.pdf';

export function getSponsorshipPacketUrl(): string {
  return getStorageUrl(SPONSORSHIP_PACKET_STORAGE_PATH);
}

const logo = (file: string) => `/images/sponsors/2026-2027/${file}`;

export const SPONSOR_TIERS_2026: SponsorTier2026[] = [
  {
    name: 'BUILDER',
    sponsors: [
      {
        name: 'Shield AI',
        logo: logo('shield-ai.png'),
        url: 'https://www.shield.ai',
        scaleClass: 'h-16 md:h-20',
      },
    ],
  },
  {
    name: 'ORBITER',
    sponsors: [
      {
        name: 'DENSO',
        logo: logo('denso.png'),
        url: 'https://www.denso.com/global/en/',
        scaleClass: 'h-14 md:h-16',
      },
    ],
  },
  {
    name: 'LAUNCHER',
    sponsors: [
      { name: 'HEBI Robotics', logo: logo('hebi-robotics.png'), url: 'https://www.hebirobotics.com', scaleClass: 'h-16' },
      { name: 'ELEGOO', logo: logo('elegoo.png'), url: 'https://www.elegoo.com', scaleClass: 'h-10' },
      { name: 'SUNLU', logo: logo('sunlu.png'), url: 'https://www.sunlu.com', scaleClass: 'h-10' },
      { name: 'Anduril', logo: logo('anduril.png'), url: 'https://www.anduril.com', scaleClass: 'h-10' },
      {
        name: 'Andrew, Linda, & Alex Nelson',
        logo: logo('nelson-family.png'),
        url: '#',
        scaleClass: 'h-16',
      },
      {
        name: 'Red Whittaker',
        logo: logo('red-whittaker.png'),
        url: 'https://www.ri.cmu.edu/ri-faculty/william-red-l-whittaker/',
        scaleClass: 'h-8',
      },
      {
        name: 'Wenshan Wang',
        logo: logo('wenshan-wang.png'),
        url: 'https://www.ri.cmu.edu/ri-faculty/wenshan-wang/',
        scaleClass: 'h-8',
      },
      { name: 'Stratasys', logo: logo('stratasys.png'), url: 'https://www.stratasys.com', scaleClass: 'h-12' },
      { name: 'Protocase', logo: logo('protocase.png'), url: 'https://www.protocase.com', scaleClass: 'h-20' },
      { name: 'Siemens', logo: logo('siemens.png'), url: 'https://www.siemens.com', scaleClass: 'h-10' },
      { name: 'Kenesto', logo: logo('kenesto.png'), url: 'https://www.kenesto.com', scaleClass: 'h-12' },
      { name: 'Mouser Electronics', logo: logo('mouser-electronics.png'), url: 'https://www.mouser.com', scaleClass: 'h-14' },
      { name: 'SendCutSend', logo: logo('sendcutsend.png'), url: 'https://sendcutsend.com/', scaleClass: 'h-10' },
      { name: 'RapidHarness', logo: logo('rapidharness.png'), url: 'https://www.rapidharness.com', scaleClass: 'h-10' },
      { name: 'Altium', logo: logo('altium.png'), url: 'https://www.altium.com', scaleClass: 'h-14' },
    ],
  },
  {
    name: 'FRIENDS OF CM3',
    sponsors: [
      { name: 'Drive', logo: logo('drive.png'), url: '#', scaleClass: 'h-12' },
      {
        name: 'Eaglet Capital LLC',
        logo: logo('eaglet-capital.png'),
        url: 'https://eagletcapital.tech',
        scaleClass: 'h-28',
      },
    ],
  },
];

const INDIVIDUAL_NAMES = new Set([
  'Andrew, Linda, & Alex Nelson',
  'Red Whittaker',
  'Wenshan Wang',
]);

/** Corporate 2026–2027 logos for the homepage marquee, in tier order. */
export const CORPORATE_MARQUEE_2026: MarqueeSponsor[] = SPONSOR_TIERS_2026.flatMap((tier) =>
  tier.sponsors
    .filter((sponsor) => !INDIVIDUAL_NAMES.has(sponsor.name))
    .map(({ name, logo, url }) => ({ name, logo, url }))
);

export type LegacySponsor = {
  name: string;
  logo: string;
  url: string;
};

export type LegacySeason = {
  years: string;
  rover: string;
  sponsors: LegacySponsor[];
};

export const LEGACY_SEASONS: LegacySeason[] = [
  {
    years: '2025–2026',
    rover: 'ATLAS',
    sponsors: [
      { name: 'Ford', logo: getStorageUrl('sponsors/marquee/ford.png'), url: 'https://www.ford.com' },
      { name: 'Gecko Robotics', logo: getStorageUrl('sponsors/marquee/gecko-robotics.png'), url: 'https://www.geckorobotics.com/' },
      { name: 'Gleason', logo: getStorageUrl('sponsors/marquee/gleason.png'), url: 'https://www.gleason.com/design' },
      { name: 'AirLab', logo: getStorageUrl('sponsors/marquee/airlab.png'), url: 'https://theairlab.org/' },
      { name: 'Lockheed Martin', logo: getStorageUrl('sponsors/marquee/lockheed-martin.png'), url: 'https://www.lockheedmartin.com/en-us/index.html' },
      { name: 'SICK', logo: getStorageUrl('sponsors/marquee/sick.png'), url: 'https://www.sick.com' },
      { name: 'XSens', logo: getStorageUrl('sponsors/marquee/xsens.png'), url: 'https://www.xsens.com/' },
      { name: 'Ansys', logo: getStorageUrl('sponsors/marquee/ansys.png'), url: 'https://ansys.synopsys.com/' },
      { name: 'KISSsoft', logo: getStorageUrl('sponsors/marquee/kisssoft.png'), url: 'https://www.kisssoft.com' },
      { name: 'Onshape', logo: getStorageUrl('sponsors/marquee/onshape.png'), url: 'https://www.onshape.com/en/' },
      {
        name: 'Clint Kelly',
        logo: '',
        url: 'https://humanityindeepspace.com/april-2025-panel/clint-kelly',
      },
      { name: 'Howie Choset', logo: '', url: 'https://www.cs.cmu.edu/~choset/' },
    ],
  },
];
