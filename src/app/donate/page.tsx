'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

const DONATION_URL =
  'https://givenow.cmu.edu/campaigns/42524/donations/new?designation=carnegiemellonmoonminers';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const DonatePage = () => {
  const router = useRouter();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [pending, setPending] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = fullName.trim();
    const mail = email.trim();

    if (name.length < 2) {
      setError('Enter your full name.');
      return;
    }
    if (!EMAIL_PATTERN.test(mail)) {
      setError('Enter a valid email address.');
      return;
    }

    setError('');
    setPending(true);

    try {
      const response = await fetch('/api/donors', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email: mail }),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as { error?: string } | null;
        setError(data?.error ?? 'Could not save your details. Try again.');
        setPending(false);
        return;
      }

      window.open(DONATION_URL, '_blank', 'noopener,noreferrer');
      router.push('/thank-you?from=donate');
    } catch {
      setError('Could not save your details. Try again.');
      setPending(false);
    }
  };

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
        <div className="w-full max-w-3xl card-cosmic clip-corner-sm backdrop-blur-md px-7 py-14 sm:px-14 sm:py-16">
          <div className="text-center mb-14">
            <p className="eyebrow mb-4 flex items-center justify-center gap-3">
              <span className="inline-block h-px w-10 bg-tartan" aria-hidden />
              Fuel The Mission
              <span className="inline-block h-px w-10 bg-tartan" aria-hidden />
            </p>
            <h1 className="text-3xl sm:text-4xl font-semibold text-starlight mb-4">
              Support Moon Miners
            </h1>
            <p className="text-lg text-moon-dust leading-relaxed max-w-xl mx-auto">
              Your donation helps us push the boundaries of planetary robotics.
              Please fill out the form below before proceeding to the donation page.
            </p>
          </div>

          <form onSubmit={handleSubmit} aria-busy={pending} noValidate className="w-full max-w-xl mx-auto">
            <div className="mb-8">
              <label htmlFor="fullName" className="block mb-3 text-sm font-medium text-starlight">
                Full Name *
              </label>
              <input
                id="fullName"
                type="text"
                name="fullName"
                required
                autoComplete="name"
                placeholder="John Doe"
                value={fullName}
                aria-invalid={error ? true : undefined}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full h-14 px-5 bg-void/70 border border-titanium/40 text-starlight text-base outline-none transition-colors focus:border-supernova/70 placeholder:text-titanium"
              />
            </div>

            <div className="mb-10">
              <label htmlFor="email" className="block mb-3 text-sm font-medium text-starlight">
                Email Address *
              </label>
              <input
                id="email"
                type="email"
                name="email"
                required
                autoComplete="email"
                placeholder="johndoe@gmail.com"
                value={email}
                aria-invalid={error ? true : undefined}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-14 px-5 bg-void/70 border border-titanium/40 text-starlight text-base outline-none transition-colors focus:border-supernova/70 placeholder:text-titanium"
              />
            </div>

            <ul className="mb-6 list-disc space-y-2 pl-5 text-sm leading-relaxed text-moon-dust">
              <li>Rover hardware and field testing</li>
              <li>Travel to Kennedy Space Center</li>
              <li>Outreach that brings more students into the build</li>
            </ul>
            <p className="mb-6 text-sm text-moon-dust leading-relaxed">
              The GiveNow form will already have Carnegie Mellon Moon Miners selected as the
              designation.
            </p>

            {error && (
              <p role="alert" className="mb-4 text-sm text-supernova">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={pending}
              className="w-full h-14 bg-tartan text-starlight text-base font-semibold uppercase tracking-wider transition-all hover:bg-supernova glow-supernova-hover cursor-pointer disabled:cursor-wait disabled:opacity-60"
            >
              {pending ? 'Saving…' : 'Continue to donation'}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
};

export default DonatePage;
