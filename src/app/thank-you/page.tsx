import Link from 'next/link';

const DONATION_URL =
  'https://givenow.cmu.edu/campaigns/42524/donations/new?designation=carnegiemellonmoonminers';

export const metadata = {
  title: 'Thank you',
  description: 'Thanks for supporting Carnegie Mellon University\'s Moon Miners.',
  robots: { index: false, follow: false },
};

export default async function ThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string; fallback?: string }>;
}) {
  const { from, fallback } = await searchParams;
  const donate = from === 'donate';
  const interestFallback = !donate && fallback === '1';

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(51,32,79,0.5) 0%, rgba(196,18,48,0.12) 55%, transparent 80%)',
        }}
        aria-hidden
      />

      <main className="relative flex justify-center items-start px-5 pt-36 pb-24">
        <div className="w-full max-w-3xl card-cosmic clip-corner-sm backdrop-blur-md px-7 py-14 sm:px-14 sm:py-16 text-center">
          <p className="eyebrow mb-4">Moon Miners</p>
          <h1 className="text-3xl sm:text-4xl font-semibold text-starlight mb-4">
            {donate ? 'Thanks for supporting the build' : 'You’re on the interest list'}
          </h1>
          <p className="text-lg text-moon-dust leading-relaxed max-w-xl mx-auto">
            {donate
              ? 'Your name and email are saved. Finish the gift on CMU GiveNow — Carnegie Mellon Moon Miners is already selected.'
              : interestFallback
                ? 'A Google Form should have opened in a new tab so you can confirm your interest. We’ll follow up with next steps to apply.'
                : 'We’ll reach out with next steps to apply.'}
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            {donate && (
              <a
                href={DONATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center bg-tartan px-6 text-sm font-semibold uppercase tracking-wider text-starlight transition-colors hover:bg-supernova"
              >
                Open GiveNow
              </a>
            )}
            <Link
              href="/"
              className="inline-flex h-12 items-center border border-titanium/50 px-6 text-sm font-semibold uppercase tracking-wider text-starlight transition-colors hover:border-supernova/70"
            >
              Back home
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
