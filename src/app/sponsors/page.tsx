import { SponsorLanding } from '@/components/sponsors/SponsorLanding';
import SponsorMiddle from '@/components/sponsors/SponsorMiddle';

export const metadata = {
  title: 'Sponsors',
  description: 'Our valued sponsors supporting lunar robotics research and development.',
};

export default function SponsorsPage() {
  return (
    <div className="relative">
      <SponsorLanding />
      <SponsorMiddle />
    </div>
  );
}
