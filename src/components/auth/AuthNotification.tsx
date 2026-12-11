import { useEffect } from 'react';
import {
  CheckCircle2,
  Heart,
  AlertCircle,
  X,
} from 'lucide-react';

export interface AuthNotice {
  type: 'success' | 'error' | 'logout';
  title: string;
  message: string;
}

interface AuthNotificationProps {
  notice: AuthNotice;
  onClose: () => void;
}

export function AuthNotification({
  notice,
  onClose,
}: AuthNotificationProps) {
  useEffect(() => {
    const timer = window.setTimeout(onClose, 5000);

    return () => window.clearTimeout(timer);
  }, [notice, onClose]);

  const Icon =
    notice.type === 'error'
      ? AlertCircle
      : notice.type === 'logout'
        ? Heart
        : CheckCircle2;

  const iconStyle =
    notice.type === 'error'
      ? 'bg-red-100 text-red-600'
      : notice.type === 'logout'
        ? 'bg-[#FCE4EF] text-[#B45B7C]'
        : 'bg-[#E6EEDB] text-[#637C50]';

  return (
    <div
      role={notice.type === 'error' ? 'alert' : 'status'}
      className="fixed bottom-5 right-4 z-[9999] flex w-[calc(100%-2rem)] max-w-[390px] items-center gap-3 rounded-2xl border border-[#F9B8CE] bg-[#FFF9EF] p-4 text-[#4A2C0A] shadow-xl sm:bottom-8 sm:right-8"
    >
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${iconStyle}`}
      >
        <Icon size={22} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold">
          {notice.title}
        </p>

        <p className="mt-1 text-xs leading-relaxed text-[#896B59]">
          {notice.message}
        </p>
      </div>

      <button
        type="button"
        onClick={onClose}
        aria-label="Dismiss notification"
        className="shrink-0 rounded-full p-1.5 text-[#896B59] hover:bg-[#FCE4EF]"
      >
        <X size={16} />
      </button>
    </div>
  );
}