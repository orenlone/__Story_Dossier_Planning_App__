import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import type { HeroImageMeta } from '../shared/types';

interface JobHeroBannerProps {
  jobId: string;
  workingTitle: string;
  heroImage: HeroImageMeta | null | undefined;
  variant: 'showcase' | 'banner';
}

export function JobHeroBanner({ jobId, workingTitle, heroImage, variant }: JobHeroBannerProps) {
  const [showPrompt, setShowPrompt] = useState(false);

  if (!heroImage) return null;

  const src = `/api/jobs/${encodeURIComponent(jobId)}/hero-image?v=${encodeURIComponent(heroImage.updatedAt)}`;
  const isShowcase = variant === 'showcase';

  return (
    <figure
      aria-label={`${workingTitle} hero artwork`}
      className={`${isShowcase ? 'mb-8' : 'mb-6'} rounded-xl overflow-hidden theme-surface`}
    >
      <div className={isShowcase ? 'w-full aspect-[16/9] max-h-[360px] overflow-hidden' : 'w-full h-36 sm:h-44 overflow-hidden'}>
        <img
          src={src}
          alt={heroImage.caption || workingTitle}
          className="w-full h-full object-cover block"
          loading="eager"
        />
      </div>

      <figcaption className="px-4 py-3 border-t theme-divider flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <span className="font-display text-sm font-semibold text-bright truncate">{workingTitle}</span>
            {heroImage.caption && (
              <span className="text-xs text-muted leading-snug">{heroImage.caption}</span>
            )}
          </div>
        </div>

        {isShowcase && heroImage.prompt && (
          <button
            type="button"
            onClick={() => setShowPrompt((v) => !v)}
            aria-expanded={showPrompt}
            className="inline-flex items-center gap-1 text-xs text-muted hover:text-bright shrink-0"
          >
            <span>Art Brief</span>
            {showPrompt ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        )}
      </figcaption>

      {isShowcase && showPrompt && heroImage.prompt && (
        <div className="px-4 pb-3 pt-2 border-t theme-divider text-xs text-muted leading-relaxed">
          {heroImage.prompt}
        </div>
      )}
    </figure>
  );
}
