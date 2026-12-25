import { useEffect, useRef } from 'react';

interface ThemeOption {
  id: string;
  name: string;
  group: string;
  icon: string;
  mood: string;
  swatches: string[];
}

interface ThemePickerInstance {
  setTheme: (id: string) => void;
  getTheme: () => string;
  destroy: () => void;
}

interface ThemePickerModule {
  THEMES?: ThemeOption[];
  initThemePicker: (options: {
    mountElement: HTMLElement;
    storageKey: string;
    defaultTheme: string;
    themes?: ThemeOption[];
  }) => ThemePickerInstance | null;
}

const STORAGE_KEY = 'adventure-dossier-builder-theme';
const DEFAULT_THEME = 'starseed';

const STARSEED_THEME: ThemeOption = {
  id: 'starseed',
  name: 'Starseed',
  group: 'Featured',
  icon: '✦',
  mood: 'Deep cosmic indigo, cobalt vaults, luminous teal & seafoam',
  swatches: ['#10022a', '#041b5c', '#00c6bf', '#69f0c7'],
};

export function ThemePickerSlot() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let cancelled = false;
    let instance: ThemePickerInstance | null = null;
    const mountEl = containerRef.current;

    if (!mountEl) return;

    const moduleUrl = new URL('/vendor/themes/themes.picker.js', window.location.origin).href;
    import(/* @vite-ignore */ moduleUrl)
      .then((mod: ThemePickerModule) => {
        if (cancelled || !mountEl) return;
        const baseThemes = Array.isArray(mod.THEMES) ? mod.THEMES : [];
        const mergedThemes = [
          STARSEED_THEME,
          ...baseThemes.filter((t) => t.id !== STARSEED_THEME.id),
        ];
        instance = mod.initThemePicker({
          mountElement: mountEl,
          storageKey: STORAGE_KEY,
          defaultTheme: DEFAULT_THEME,
          themes: mergedThemes,
        });
      })
      .catch((err) => {
        console.error('[ThemePickerSlot] Failed to load standalone theme picker:', err);
      });

    return () => {
      cancelled = true;
      instance?.destroy();
    };
  }, []);

  return <div id="theme-picker-container" ref={containerRef} className="shrink-0" />;
}
