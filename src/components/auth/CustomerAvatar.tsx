import { useState } from 'react';
import type { AuthUser } from '../../lib/auth';

interface CustomerAvatarProps {
  user: AuthUser;
  className?: string;
}

export function CustomerAvatar({
  user,
  className = '',
}: CustomerAvatarProps) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);

  const initial = (
    user.fullName?.trim() ||
    user.email ||
    'B'
  ).charAt(0).toUpperCase();

  const avatarUrl = user.avatarUrl?.startsWith('https://')
    ? user.avatarUrl
    : null;

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#FFE58F] font-semibold text-[#4A2C0A] ${className}`}
    >
      {avatarUrl && failedUrl !== avatarUrl ? (
        <img
          src={avatarUrl}
          alt=""
          referrerPolicy="no-referrer"
          onError={() => setFailedUrl(avatarUrl)}
          className="h-full w-full object-cover"
        />
      ) : (
        initial
      )}
    </span>
  );
}