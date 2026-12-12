import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { X, Mail, ArrowRight, ShieldCheck, LoaderCircle } from 'lucide-react';
import { TinyFlower } from '../doodles/Doodles';
import { useAuth } from '../../hooks/useAuth';
import { OtpVerification } from './OtpVerification';

interface LoginModalProps {
  onClose: () => void;
}

export function LoginModal({ onClose }: LoginModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { requestOtp, signInWithGoogle, isLoading } = useAuth();

  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [otpBusy, setOtpBusy] = useState(false);
  const [error, setError] = useState('');
  const [codeRequested, setCodeRequested] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;

    dialog?.showModal();
    document.body.style.overflow = 'hidden';

    return () => {
      dialog?.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  async function handleGoogleLogin() {
    if (busy || isLoading) return;

    setBusy(true);
    setError('');

    try {
      await signInWithGoogle();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Google login failed. Please try again.',
      );
      setBusy(false);
    }
  }

  async function handleEmailSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (busy || isLoading) return;

    setBusy(true);
    setError('');

    try {
      await requestOtp(email);
      setCodeRequested(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Something went wrong. Please try again.',
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label={codeRequested ? "Email verification" : "Login to Bloom With Me"}
      onCancel={(event) => {
        event.preventDefault();
        if (!busy && !otpBusy) onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget && !busy && !otpBusy) {
          onClose();
        }
      }}
      className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-[440px] max-h-[90dvh] overflow-y-auto rounded-[32px] border border-[#F9B8CE] bg-[#FFF9EF] p-0 text-[#4A2C0A] shadow-[0_25px_100px_rgba(74,44,10,0.22)] backdrop:bg-[#4A2C0A]/35 backdrop:backdrop-blur-sm"
    >
      <div className="relative overflow-hidden bg-gradient-to-br from-[#FFF9EF] via-[#FFF3D6] to-[#FCE4EF] px-6 py-8 sm:px-9">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-8 -top-8 h-32 w-32 rounded-full bg-[#FFE58F]/40 blur-2xl"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-[#F9B8CE]/50 blur-3xl"
        />

        <button
          type="button"
          disabled={busy || otpBusy}
          onClick={onClose}
          aria-label="Close login"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/70 transition-colors hover:bg-[#F9B8CE] disabled:opacity-50"
        >
          <X size={18} />
        </button>

        {codeRequested ? (
          <div className="relative pt-3 pb-5">
            <OtpVerification
              email={email.trim().toLowerCase()}
              onBack={() => {
                setCodeRequested(false);
                setError('');
              }}
              onSuccess={onClose}
              onBusyChange={setOtpBusy}
            />
          </div>
        ) : (
          <>
<div className="relative text-center">
          <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full border border-white bg-white/65 shadow-sm">
            <TinyFlower
              size={54}
              petalColor="#F4C430"
              centerColor="#8B572A"
            />
          </div>

          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A14F6D]">
            A little more bloom in your life
          </p>

          <h2
            id="login-heading"
            className="font-display text-4xl leading-tight"
          >
            Hello, <span className="italic text-[#B45B7C]">lovely!</span>
          </h2>

          <p className="mt-2 text-sm leading-relaxed text-[#896B59]">
            Welcome to your little corner of happiness.
          </p>
        </div>

        <div className="relative mt-7 space-y-4">
          <button
            type="button"
            disabled={busy || isLoading}
            onClick={handleGoogleLogin}
            className="flex w-full items-center justify-center gap-3 rounded-full border border-[#E8D8CB] bg-white px-5 py-3.5 text-sm font-semibold shadow-sm transition-all hover:border-[#F9B8CE] hover:shadow-md disabled:opacity-50"
          >
            <svg viewBox="0 0 48 48" className="h-5 w-5" aria-hidden="true">
              <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"/>
              <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6C44.4 38.03 46.98 31.87 46.98 24.55Z"/>
              <path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.79-4.59l-7.98-6.19A24 24 0 0 0 0 24c0 3.87.93 7.53 2.56 10.78Z"/>
              <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.8l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"/>
            </svg>

            Continue with Google
          </button>

          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-[#DCC9BC]" />
            <span className="text-xs text-[#896B59]">
              or continue with email
            </span>
            <div className="h-px flex-1 bg-[#DCC9BC]" />
          </div>

          <form onSubmit={handleEmailSubmit} className="space-y-3">
            <label
              htmlFor="login-email"
              className="block text-sm font-semibold"
            >
              Email address
            </label>

            <div className="flex items-center gap-3 rounded-2xl border border-[#EAB9CB] bg-white px-4 focus-within:border-[#B45B7C] focus-within:ring-2 focus-within:ring-[#F9B8CE]/50">
              <Mail size={18} className="shrink-0 text-[#B45B7C]" />

              <input
                id="login-email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
                disabled={busy || codeRequested}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                className="min-w-0 flex-1 bg-transparent py-3.5 text-sm outline-none placeholder:text-[#A68A80]"
              />
            </div>

            {error && (
              <p role="alert" className="rounded-xl bg-red-50 p-3 text-xs text-red-700">
                {error}
              </p>
            )}

            

            <button
              type="submit"
              disabled={busy || codeRequested || isLoading}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#F9B8CE] px-5 py-3.5 text-sm font-semibold shadow-[0_4px_0_#E8A0B8] transition-all hover:bg-[#F3A4C0] active:translate-y-0.5 disabled:opacity-60"
            >
              {busy ? (
                <>
                  <LoaderCircle size={17} className="animate-spin" />
                  Sending code...
                </>
              ) : (
                <>
                  Send verification code
                  <ArrowRight size={17} />
                </>
              )}
            </button>
          </form>

          <button
            type="button"
            disabled={busy || otpBusy}
            onClick={onClose}
            className="mx-auto block py-2 text-xs text-[#896B59] underline underline-offset-4 hover:text-[#4A2C0A]"
          >
            Continue as a guest
          </button>

          
          </div>
          </>
        )}

        <div className="relative mt-4">
<div className="flex items-center justify-center gap-1.5 text-[11px] text-[#637C50]">
            <ShieldCheck size={14} />
            Your information stays protected
          </div>
        </div>
      </div>
    </dialog>
  );
}