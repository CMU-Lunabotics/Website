'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { subscribeToMailingList } from '@/app/actions/mailing-list';

export function MailingListForm() {
  const router = useRouter();
  const [message, setMessage] = useState('');
  const [isPending, startTransition] = useTransition();

  function handleSubmit(formData: FormData) {
    setMessage('');
    startTransition(async () => {
      const result = await subscribeToMailingList(formData);
      if (result?.error) {
        setMessage(result.error);
        return;
      }

      if (result?.usedFallback && result.openUrl) {
        window.open(result.openUrl, '_blank', 'noopener,noreferrer');
        router.push('/thank-you?from=interest&fallback=1');
        return;
      }

      router.push('/thank-you?from=interest');
    });
  }

  return (
    <>
      <form action={handleSubmit} aria-busy={isPending} className="mt-4 flex flex-col gap-3">
        <input
          type="text"
          name="fullName"
          required
          autoComplete="name"
          aria-invalid={message ? true : undefined}
          placeholder="Full name"
          className="h-10 w-full border border-titanium/40 bg-transparent px-3.5 text-sm text-starlight placeholder:text-titanium outline-none transition-colors focus:border-supernova/70"
        />
        <div className="flex gap-3">
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            aria-invalid={message ? true : undefined}
            placeholder="CMU email"
            className="h-10 w-full min-w-0 flex-1 border border-titanium/40 bg-transparent px-3.5 text-sm text-starlight placeholder:text-titanium outline-none transition-colors focus:border-supernova/70"
          />
          <button
            type="submit"
            disabled={isPending}
            className="h-10 shrink-0 bg-tartan px-5 text-sm font-bold uppercase tracking-wider text-starlight transition-colors hover:bg-supernova disabled:cursor-wait disabled:opacity-60"
          >
            {isPending ? 'Joining…' : 'Join'}
          </button>
        </div>
      </form>
      {message && (
        <p role="alert" className="mt-2 text-xs text-supernova">{message}</p>
      )}
    </>
  );
}
