import { useEffect, useRef, useState } from 'react';
import {
  X,
  Mail,
  CalendarDays,
  ShieldCheck,
  LogOut,
  LoaderCircle,
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { CustomerAvatar } from './CustomerAvatar';

interface ProfileModalProps {
  onClose: () => void;
}

export function ProfileModal({ onClose }: ProfileModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { user, signOut } = useAuth();

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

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

  async function handleLogout() {
    if (busy) return;

    setBusy(true);
    setError('');

    try {
      await signOut();
      onClose();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to log out. Please try again.',
      );
    } finally {
      setBusy(false);
    }
  }

  if (!user) return null;

  const firstName =
    user.fullName?.trim().split(/\s+/)[0] || 'lovely';

  const memberSince = new Date(
    user.createdAt,
  ).toLocaleDateString('en-IN', {
    month: 'long',
    year: 'numeric',
  });

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="profile-heading"
      onCancel={(event) => {
        event.preventDefault();
        if (!busy) onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget && !busy) {
          onClose();
        }
      }}
      className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-[440px] overflow-y-auto rounded-[32px] border border-[#F9B8CE] bg-[#FFF9EF] p-0 text-[#4A2C0A] shadow-2xl backdrop:bg-[#4A2C0A]/35 backdrop:backdrop-blur-sm"
    >
      <div className="relative bg-gradient-to-br from-[#FFF9EF] via-[#FFF3D6] to-[#FCE4EF] px-6 py-8 sm:px-9">

        <button
          type="button"
          disabled={busy}
          onClick={onClose}
          aria-label="Close profile"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/70 hover:bg-[#F9B8CE]"
        >
          <X size={18} />
        </button>

        <div className="text-center">
          <CustomerAvatar
            user={user}
            className="mx-auto h-24 w-24 border-4 border-white text-3xl shadow-md"
          />

          <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A14F6D]">
            Your little blooming world
          </p>

          <h2
            id="profile-heading"
            className="mt-2 break-words font-display text-3xl"
          >
            Hello,{' '}
            <span className="italic text-[#B45B7C]">
              {firstName}!
            </span>
          </h2>

          <p className="mt-2 text-sm text-[#896B59]">
            We are so happy you are here.
          </p>
        </div>

        <div className="mt-7 space-y-3">

          <div className="flex items-center gap-3 rounded-2xl border border-white bg-white/75 p-4">
            <Mail size={19} className="shrink-0 text-[#B45B7C]" />

            <div className="min-w-0">
              <p className="text-xs text-[#896B59]">
                Email address
              </p>

              <p className="mt-1 break-all text-sm font-semibold">
                {user.email}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-white bg-white/75 p-4">
            <CalendarDays size={19} className="shrink-0 text-[#B45B7C]" />

            <div>
              <p className="text-xs text-[#896B59]">
                Blooming with us since
              </p>

              <p className="mt-1 text-sm font-semibold">
                {memberSince}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 rounded-2xl bg-[#E6EEDB] p-3 text-xs font-medium text-[#48613C]">
            <ShieldCheck size={17} />
            Verified account
          </div>

          {error && (
            <p role="alert" className="rounded-xl bg-red-50 p-3 text-xs text-red-700">
              {error}
            </p>
          )}

          <button
            type="button"
            disabled={busy}
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-full border border-[#EAB9CB] bg-[#FCE4EF] px-5 py-3.5 text-sm font-semibold text-[#A14F6D] transition-colors hover:bg-[#F9B8CE] disabled:opacity-50"
          >
            {busy ? (
              <LoaderCircle size={17} className="animate-spin" />
            ) : (
              <LogOut size={17} />
            )}

            {busy ? 'Logging out...' : 'Logout'}
          </button>
        </div>

        <p className="mt-5 text-center text-xs text-[#896B59]">
          A little happiness, handmade with love.
        </p>
      </div>
    </dialog>
  );
}