import { Lock } from 'lucide-react';
import type { PassNumber } from '../shared/types';

interface PassHeaderProps {
  passNumber: PassNumber;
  title: string;
  subtitle: string;
  isLocked: boolean;
  lockedAt?: string | null;
}

export function PassHeader({ passNumber, title, subtitle, isLocked, lockedAt }: PassHeaderProps) {
  return (
    <header className="pb-6 mb-8 border-b theme-divider">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-3xl">
          <div className="flex items-center gap-2 text-xs font-medium text-muted tabular-nums">
            <span className="text-accent-primary font-semibold">Pass 0{passNumber} of 07</span>
            <span aria-hidden="true">·</span>
            <span>{isLocked ? 'Locked in job folder (read-only)' : 'Active gateway'}</span>
            {isLocked && lockedAt && (
              <>
                <span aria-hidden="true">·</span>
                <span>{new Date(lockedAt).toLocaleString()}</span>
              </>
            )}
          </div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-bright">{title}</h1>
          <p className="text-sm text-muted leading-relaxed">{subtitle}</p>
        </div>

        {isLocked && (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-md theme-surface text-xs font-medium text-status-saved shrink-0">
            <Lock className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Approved &amp; Locked</span>
          </div>
        )}
      </div>
    </header>
  );
}
