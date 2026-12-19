import { useState } from 'react';
import type { FormEvent } from 'react';
import { MapPin, Phone, Mail, Send, CheckCircle, AlertCircle, LoaderCircle } from 'lucide-react';
import SectionTitle from './SectionTitle';
import { contactInfo } from '../data/content';
import { supabase } from '../lib/supabase';

type Status = 'idle' | 'submitting' | 'success' | 'error';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const initialForm: FormState = { name: '', email: '', subject: '', message: '' };

function validate(form: FormState) {
  const errors: Partial<Record<keyof FormState, string>> = {};
  if (form.name.trim().length < 2) errors.name = 'Veuillez entrer votre nom complet (2 caractères minimum).';
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email.trim())) errors.email = 'Veuillez entrer une adresse e-mail valide.';
  if (form.subject.trim().length < 3) errors.subject = 'Veuillez indiquer un sujet (3 caractères minimum).';
  if (form.message.trim().length < 10) errors.message = 'Votre message doit contenir au moins 10 caractères.';
  return errors;
}

const infoItems = [
  { icon: MapPin, label: 'Adresse', value: contactInfo.address },
  { icon: Phone, label: 'Téléphone', value: contactInfo.phone },
  { icon: Mail, label: 'E-mail', value: contactInfo.email },
];

const inputClasses = (hasError: boolean) =>
  `w-full rounded-lg border bg-neutral-900 px-4 py-3 text-sm text-white placeholder-neutral-500 transition-colors focus:outline-none focus:ring-2 ${
    hasError
      ? 'border-red-600 focus:ring-red-600/40'
      : 'border-neutral-700 focus:border-red-600 focus:ring-red-600/40'
  }`;

export default function Contact() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<Status>('idle');

  const set = (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate(form);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    if (!supabase) {
      setStatus('error');
      return;
    }

    setStatus('submitting');
    const { error } = await supabase.from('contact_messages').insert({
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
    });

    if (error) {
      setStatus('error');
      return;
    }

    setStatus('success');
    setForm(initialForm);
    setErrors({});
  };

  return (
    <section id="contact" className="scroll-mt-16 bg-neutral-900 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionTitle
          kicker="Contact"
          title="Contactez-nous"
          description="Une question ? Envie de commencer votre transformation ? Contactez notre équipe."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-5">
          <div className="space-y-4 lg:col-span-2">
            {infoItems.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="flex items-center gap-4 rounded-xl border border-neutral-800 bg-neutral-950 p-5 transition-colors hover:border-red-600/60"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-red-600/15 text-red-600">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold tracking-[0.2em] text-neutral-500 uppercase">{label}</p>
                  <p className="mt-0.5 font-semibold text-white">{value}</p>
                </div>
              </div>
            ))}

            <div className="rounded-xl border border-neutral-800 bg-neutral-950 p-5">
              <p className="text-xs font-bold tracking-[0.2em] text-neutral-500 uppercase">Horaires</p>
              <div className="mt-3 space-y-1.5 text-sm text-neutral-300">
                <p className="flex justify-between"><span>Lundi – Vendredi</span><span className="font-semibold text-white">06:00 – 23:00</span></p>
                <p className="flex justify-between"><span>Samedi</span><span className="font-semibold text-white">08:00 – 21:00</span></p>
                <p className="flex justify-between"><span>Dimanche</span><span className="font-semibold text-white">09:00 – 19:00</span></p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-neutral-800 bg-neutral-950 p-6 sm:p-8"
              aria-label="Formulaire de contact"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-sm font-semibold text-white">
                    Nom complet <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Votre nom"
                    value={form.name}
                    onChange={set('name')}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    className={inputClasses(!!errors.name)}
                  />
                  {errors.name && <p id="error-name" role="alert" className="mt-1.5 text-xs text-red-500">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-sm font-semibold text-white">
                    Adresse e-mail <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="vous@exemple.com"
                    value={form.email}
                    onChange={set('email')}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className={inputClasses(!!errors.email)}
                  />
                  {errors.email && <p id="error-email" role="alert" className="mt-1.5 text-xs text-red-500">{errors.email}</p>}
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-subject" className="mb-1.5 block text-sm font-semibold text-white">
                  Sujet <span className="text-red-600">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="Sujet de votre message"
                  value={form.subject}
                  onChange={set('subject')}
                  aria-invalid={!!errors.subject}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                  className={inputClasses(!!errors.subject)}
                />
                {errors.subject && <p id="error-subject" role="alert" className="mt-1.5 text-xs text-red-500">{errors.subject}</p>}
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="mb-1.5 block text-sm font-semibold text-white">
                  Message <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Écrivez votre message ici..."
                  value={form.message}
                  onChange={set('message')}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  className={inputClasses(!!errors.message)}
                />
                {errors.message && <p id="error-message" role="alert" className="mt-1.5 text-xs text-red-500">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-red-600 px-6 py-3.5 font-bold text-white transition-all hover:bg-red-700 hover:shadow-lg hover:shadow-red-600/30 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {status === 'submitting' ? (
                  <>
                    <LoaderCircle className="h-4 w-4 animate-spin" />
                    Envoi en cours...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Envoyer le message
                  </>
                )}
              </button>

              {status === 'success' && (
                <div role="status" className="mt-5 flex items-start gap-3 rounded-lg border border-red-600/40 bg-red-600/10 p-4">
                  <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                  <p className="text-sm text-neutral-200">
                    <span className="font-bold text-white">Message envoyé avec succès !</span> Merci de nous avoir
                    contactés — notre équipe vous répondra dans les plus brefs délais.
                  </p>
                </div>
              )}
              {status === 'error' && (
                <div role="alert" className="mt-5 flex items-start gap-3 rounded-lg border border-red-600/40 bg-red-600/10 p-4">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                  <p className="text-sm text-neutral-200">
                    Une erreur est survenue lors de l'envoi. Veuillez réessayer ou nous appeler directement.
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
