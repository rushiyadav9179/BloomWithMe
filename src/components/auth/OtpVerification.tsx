import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  LoaderCircle,
  MailCheck,

} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

interface OtpVerificationProps {
  email: string;
  onBack: () => void;
  onSuccess: () => void;
  onBusyChange: (busy: boolean) => void;
}

export function OtpVerification({
  email,
  onBack,
  onSuccess,
  onBusyChange,
}: OtpVerificationProps) {
  const { requestOtp, confirmOtp, isLoading } = useAuth();

  const [token, setToken] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [cooldown, setCooldown] = useState(60);

  useEffect(() => {
    if (cooldown <= 0) return;

    const timer = window.setTimeout(() => {
      setCooldown((previous) => Math.max(0, previous - 1));
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [cooldown]);

  async function handleVerify(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (busy || isLoading || !/^\d{6}$/.test(token)) return;

    setBusy(true);
    onBusyChange(true);
    setError('');
    setNotice('');

    try {
      await confirmOtp(email, token);
      onSuccess();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Verification failed. Please try again.',
      );
    } finally {
      setBusy(false);
      onBusyChange(false);
    }
  }

  async function handleResend() {
    if (busy || isLoading || cooldown > 0) return;

    setBusy(true);
    onBusyChange(true);
    setError('');
    setNotice('');

    try {
      await requestOtp(email);
      setToken('');
      setCooldown(60);
      setNotice(
        'If accepted, a new code will arrive shortly.',
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to request another code.',
      );
    } finally {
      setBusy(false);
      onBusyChange(false);
    }
  }

  return (
    <div className="space-y-5">
      <div className="text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#FFE58F] shadow-sm">
          <MailCheck size={30} className="text-[#8B572A]" />
        </div>

        <h3 className="font-display text-3xl">
          Check your <span className="italic text-[#B45B7C]">inbox!</span>
        </h3>

        <p className="mt-2 text-sm text-[#896B59]">
          A little code to make sure it's you.
        </p>

        <p className="mt-2 break-all text-sm font-semibold text-[#A14F6D]">
          {email}
        </p>
      </div>

      <form onSubmit={handleVerify} className="space-y-4">
        <label
          htmlFor="verification-code"
          className="block text-sm font-semibold"
        >
          Enter your verification code
        </label>

        <div className="relative">
          <input
            id="verification-code"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            onPaste={(event) => {
              event.preventDefault();

              const code = event.clipboardData
                .getData('text')
                .replace(/\s/g, '');

              if (!/^\d{6}$/.test(code)) {
                setError('Please paste a valid six-digit code.');
                return;
              }

              setToken(code);
              setError('');
            }}
            pattern="[0-9]{6}"
            maxLength={6}
            required
            autoFocus
            disabled={busy}
            value={token}
            onChange={(event) => {
              setToken(
                event.target.value.replace(/\D/g, '').slice(0, 6),
              );
              setError('');
            }}
            className="peer absolute inset-0 z-10 h-full w-full cursor-text opacity-0"
          />

          <div
            aria-hidden="true"
            className="grid grid-cols-6 gap-2 rounded-xl peer-focus-visible:ring-2 peer-focus-visible:ring-[#B45B7C] peer-focus-visible:ring-offset-2"
          >
            {Array.from({ length: 6 }, (_, index) => (
              <div
                key={index}
                className={`flex h-12 items-center justify-center rounded-xl border bg-white text-xl font-semibold transition-colors sm:h-14 ${
                  index === token.length
                    ? 'border-[#B45B7C] ring-2 ring-[#F9B8CE]/50'
                    : 'border-[#EAB9CB]'
                }`}
              >
                {token[index] || (
                  <span className="text-[#D8C4B8]">-</span>
                )}
              </div>
            ))}
          </div>
        </div>

        

        {error && (
          <p role="alert" className="rounded-xl bg-red-50 p-3 text-xs text-red-700">
            {error}
          </p>
        )}

        {notice && (
          <p role="status" className="rounded-xl bg-[#E6EEDB] p-3 text-xs text-[#48613C]">
            {notice}
          </p>
        )}

        <button
          type="submit"
          disabled={busy || isLoading || token.length !== 6}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#F9B8CE] px-5 py-3.5 text-sm font-semibold shadow-[0_4px_0_#E8A0B8] transition-all hover:bg-[#F3A4C0] disabled:opacity-50"
        >
          {busy ? (
            <>
              <LoaderCircle size={17} className="animate-spin" />
              Please wait...
            </>
          ) : (
            <>
              Verify & Bloom
              <ArrowRight size={17} />
            </>
          )}
        </button>
      </form>

      <div className="space-y-3 text-center">
        <button
          type="button"
          disabled={busy || isLoading || cooldown > 0}
          onClick={handleResend}
          className="text-sm font-medium text-[#A14F6D] disabled:text-[#896B59]"
        >
          {cooldown > 0
            ? `Resend code in ${cooldown}s`
            : 'Resend verification code'}
        </button>

        <button
          type="button"
          disabled={busy}
          onClick={onBack}
          className="mx-auto flex items-center justify-center gap-1.5 text-xs text-[#896B59] underline underline-offset-4"
        >
          <ArrowLeft size={13} />
          Change email address
        </button>
      </div>
    </div>
  );
}