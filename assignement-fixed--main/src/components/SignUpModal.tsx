import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { X, CheckCircle, AlertCircle, LoaderCircle, Dumbbell } from 'lucide-react';
import { supabase } from '../lib/supabase';

type Status = 'idle' | 'submitting' | 'success' | 'error';

interface SignUpModalProps {
  open: boolean;
  onClose: () => void;
}

interface FormState {
  full_name: string;
  email: string;
  phone: string;
  plan: string;
  goal: string;
}

const PLANS = ['Essai gratuit', 'Mensuelle', 'Trimestrielle', 'Annuelle'];

const initialForm: FormState = { full_name: '', email: '', phone: '', plan: PLANS[0], goal: '' };

function validate(form: FormState) {
  const errors: Partial<Record<keyof FormState, string>> = {};
  if (form.full_name.trim().length < 2) errors.full_name = 'Veuillez entrer votre nom complet (2 caractères minimum).';
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email.trim())) errors.email = 'Veuillez entrer une adresse e-mail valide.';
  if (!/^\+?[0-9\s-]{8,20}$/.test(form.phone.trim())) errors.phone = 'Veuillez entrer un numéro de téléphone valide.';
  return errors;
}

export default function SignUpModal({ open, onClose }: SignUpModalProps) {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<Status>('idle');

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const set = (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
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
    const { error } = await supabase.from('membership_requests').insert({
      full_name: form.full_name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      plan: form.plan,
      goal: form.goal.trim() || null,
    });

    if (error) {
      setStatus('error');
      return;
    }

    setStatus('success');
    setForm(initialForm);
    setErrors({});
  };

  const inputClasses = (hasError: boolean) =>
    `w-full rounded-lg border bg-neutral-900 px-4 py-3 text-sm text-white placeholder-neutral-500 transition-colors focus:outline-none focus:ring-2 ${
      hasError
        ? 'border-red-600 focus:ring-red-600/40'
        : 'border-neutral-700 focus:border-red-600 focus:ring-red-600/40'
    }`;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Formulaire d'adhésion"
    >
      <div
        className="relative w-full max-w-lg rounded-2xl border border-neutral-800 bg-neutral-950 p-6 shadow-2xl shadow-black/60 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer le formulaire d'adhésion"
          className="absolute right-4 top-4 rounded-lg p-2 text-neutral-400 transition-colors hover:bg-white/10 hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        {status === 'success' ? (
          <div className="py-8 text-center">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-red-600/15 text-red-600">
              <CheckCircle className="h-8 w-8" />
            </span>
            <h2 className="mt-5 text-2xl font-extrabold text-white">Demande envoyée !</h2>
            <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-neutral-400">
              Merci pour votre inscription, votre demande a bien été enregistrée. Notre équipe vous
              contactera très vite pour finaliser votre adhésion et planifier votre première séance.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 rounded-lg bg-red-600 px-6 py-3 font-bold text-white transition-colors hover:bg-red-700"
            >
              Retour au site
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-red-600 text-white">
                <Dumbbell className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-xl font-extrabold text-white uppercase">Rejoignez-nous</h2>
                <p className="text-xs text-neutral-400">Commencez votre transformation dès aujourd'hui.</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-6" aria-label="Formulaire d'adhésion">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="signup-name" className="mb-1.5 block text-sm font-semibold text-white">
                    Nom complet <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="signup-name"
                    type="text"
                    autoComplete="name"
                    placeholder="Votre nom"
                    value={form.full_name}
                    onChange={set('full_name')}
                    aria-invalid={!!errors.full_name}
                    aria-describedby={errors.full_name ? 'signup-error-name' : undefined}
                    className={inputClasses(!!errors.full_name)}
                  />
                  {errors.full_name && <p id="signup-error-name" role="alert" className="mt-1.5 text-xs text-red-500">{errors.full_name}</p>}
                </div>

                <div>
                  <label htmlFor="signup-email" className="mb-1.5 block text-sm font-semibold text-white">
                    Adresse e-mail <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="signup-email"
                    type="email"
                    autoComplete="email"
                    placeholder="vous@exemple.com"
                    value={form.email}
                    onChange={set('email')}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'signup-error-email' : undefined}
                    className={inputClasses(!!errors.email)}
                  />
                  {errors.email && <p id="signup-error-email" role="alert" className="mt-1.5 text-xs text-red-500">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="signup-phone" className="mb-1.5 block text-sm font-semibold text-white">
                    Téléphone <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="signup-phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+212 6 12 34 56 78"
                    value={form.phone}
                    onChange={set('phone')}
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? 'signup-error-phone' : undefined}
                    className={inputClasses(!!errors.phone)}
                  />
                  {errors.phone && <p id="signup-error-phone" role="alert" className="mt-1.5 text-xs text-red-500">{errors.phone}</p>}
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="signup-plan" className="mb-1.5 block text-sm font-semibold text-white">
                  Formule souhaitée <span className="text-red-600">*</span>
                </label>
                <select id="signup-plan" value={form.plan} onChange={set('plan')} className={inputClasses(false)}>
                  {PLANS.map((plan) => (
                    <option key={plan} value={plan} className="bg-neutral-900">
                      {plan}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-4">
                <label htmlFor="signup-goal" className="mb-1.5 block text-sm font-semibold text-white">
                  Votre objectif <span className="text-xs font-normal text-neutral-500">(facultatif)</span>
                </label>
                <textarea
                  id="signup-goal"
                  rows={3}
                  placeholder="Ex : perdre du poids, gagner en force, vous remettre au sport..."
                  value={form.goal}
                  onChange={set('goal')}
                  className={inputClasses(false)}
                />
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-red-600 px-6 py-3.5 font-bold text-white transition-all hover:bg-red-700 hover:shadow-lg hover:shadow-red-600/30 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === 'submitting' ? (
                  <>
                    <LoaderCircle className="h-4 w-4 animate-spin" />
                    Envoi en cours...
                  </>
                ) : (
                  'Envoyer ma demande'
                )}
              </button>

              {status === 'error' && (
                <div role="alert" className="mt-4 flex items-start gap-3 rounded-lg border border-red-600/40 bg-red-600/10 p-4">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                  <p className="text-sm text-neutral-200">
                    Une erreur est survenue lors de l'envoi. Veuillez réessayer ou nous appeler directement.
                  </p>
                </div>
              )}

              <p className="mt-4 text-center text-xs text-neutral-500">
                Sans engagement. Notre équipe vous recontacte pour confirmer votre inscription.
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
