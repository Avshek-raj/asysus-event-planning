'use client';

import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Loader2, MessageCircle, Send } from 'lucide-react';
import ButtonLink from './motion/ButtonLink';
import { EVENT_TYPES, waLink } from '@/lib/utils';

type Status = 'idle' | 'sending' | 'success' | 'error';

interface ContactFormProps {
  agencyName: string;
  whatsappNumber: string;
  packageNames: string[];
}

const FORMSPREE_ENDPOINT = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

function summarise(data: Record<string, string>): string {
  return [
    'Namaste! I’d like to book a consultation.',
    `Name: ${data.name}`,
    `Phone/WhatsApp: ${data.phone}`,
    `Event: ${data.eventType}`,
    data.eventDate && `Date: ${data.eventDate}`,
    data.venue && `Venue: ${data.venue}`,
    data.packageInterest && `Package: ${data.packageInterest}`,
    data.message && `Message: ${data.message}`,
  ]
    .filter(Boolean)
    .join('\n');
}

export default function ContactForm({ agencyName, whatsappNumber, packageNames }: ContactFormProps) {
  const [status, setStatus] = useState<Status>('idle');
  const [summary, setSummary] = useState('');
  const today = new Date().toISOString().slice(0, 10);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;

    const data: Record<string, string> = {};
    new FormData(form).forEach((value, key) => {
      if (typeof value === 'string') data[key] = value.trim();
    });
    if (data.botcheck) return; // spam trap field was filled in

    const message = summarise(data);
    setSummary(message);

    // No form service configured yet: hand the inquiry straight to WhatsApp.
    if (!FORMSPREE_ENDPOINT && !WEB3FORMS_KEY) {
      window.open(waLink(whatsappNumber, message), '_blank', 'noopener,noreferrer');
      setStatus('success');
      return;
    }

    setStatus('sending');
    try {
      const payload = { ...data, subject: `New consultation inquiry from ${data.name}` };
      const response = FORMSPREE_ENDPOINT
        ? await fetch(FORMSPREE_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify(payload),
          })
        : await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ ...payload, access_key: WEB3FORMS_KEY, from_name: agencyName }),
          });

      const result: { success?: boolean } = await response.json().catch(() => ({}));
      if (response.ok && result.success !== false) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div role="status" className="rounded-2xl border border-ink/10 bg-white p-8 text-center">
        <CheckCircle2 aria-hidden className="mx-auto h-10 w-10 text-green-700" />
        <h3 className="mt-4 font-serif text-3xl">Thank you, we have your inquiry.</h3>
        <p className="mx-auto mt-3 max-w-md text-ink/75">
          We will reply within one working day. For a faster answer, send the same details on WhatsApp.
        </p>
        <ButtonLink href={waLink(whatsappNumber, summary)} external className="btn-whatsapp mt-6">
          <MessageCircle aria-hidden className="h-4 w-4" /> Continue on WhatsApp
        </ButtonLink>
        <button type="button" onClick={() => setStatus('idle')} className="mt-4 block w-full text-sm text-ink/70 underline underline-offset-4">
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5 rounded-2xl border border-ink/10 bg-white p-6 md:p-8">
      {/* Spam trap: hidden from people, filled in by bots. */}
      <input type="text" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="label">Your name</label>
          <input id="name" name="name" required autoComplete="name" className="field" placeholder="Full name" />
        </div>
        <div>
          <label htmlFor="phone" className="label">Phone / WhatsApp</label>
          <input id="phone" name="phone" type="tel" required autoComplete="tel" className="field" placeholder="+977 98XXXXXXXX" />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="eventType" className="label">Event type</label>
          <select id="eventType" name="eventType" required defaultValue="" className="field">
            <option value="" disabled>Choose one</option>
            {EVENT_TYPES.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="eventDate" className="label">Event date</label>
          <input id="eventDate" name="eventDate" type="date" min={today} className="field" />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="venue" className="label">Venue or location</label>
          <input id="venue" name="venue" className="field" placeholder="e.g. Lalitpur, or still deciding" />
        </div>
        <div>
          <label htmlFor="packageInterest" className="label">Package interest</label>
          <select id="packageInterest" name="packageInterest" defaultValue="Custom / not sure yet" className="field">
            {packageNames.map((name) => (
              <option key={name} value={name}>{name}</option>
            ))}
            <option value="Custom / not sure yet">Custom / not sure yet</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="label">Tell us about your event</label>
        <textarea id="message" name="message" rows={5} className="field" placeholder="Number of guests, colours or themes you like, budget range…" />
      </div>

      {status === 'error' && (
        <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">
          We could not send your inquiry. Please try again, or message us directly on WhatsApp.
        </p>
      )}

      <motion.button type="submit" whileTap={{ scale: 0.98 }} disabled={status === 'sending'} className="btn-primary w-full disabled:opacity-60 sm:w-auto">
        {status === 'sending' ? (
          <>
            <Loader2 aria-hidden className="h-4 w-4 animate-spin" /> Sending…
          </>
        ) : (
          <>
            <Send aria-hidden className="h-4 w-4" /> Request a consultation
          </>
        )}
      </motion.button>
    </form>
  );
}
