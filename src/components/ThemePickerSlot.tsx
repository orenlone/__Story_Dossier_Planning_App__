import { useEffect, useRef } from 'react';

interface ThemePickerInstance {
  setTheme: (id: string) => void;
  getTheme: () => string;
  destroy: () => void;
}

interface ThemePickerModule {
  initThemePicker: (options: {
    mountElement: HTMLElement;
    storageKey: string;
    defaultTheme: string;
  }) => ThemePickerInstance | null;
}

const STORAGE_KEY = 'adventure-dossier-builder-theme';
const DEFAULT_THEME = 'midnight';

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
        instance = mod.initThemePicker({
          mountElement: mountEl,
          storageKey: STORAGE_KEY,
          defaultTheme: DEFAULT_THEME,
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
