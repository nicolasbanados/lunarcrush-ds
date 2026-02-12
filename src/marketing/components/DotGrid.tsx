import React, { useEffect } from 'react';
import { Platform } from 'react-native';

const KEYFRAMES_ID = 'ds-dot-grid-keyframes';

/** Inject the CSS keyframes once on web. */
function ensureKeyframes() {
  /* eslint-disable @typescript-eslint/no-explicit-any */
  const doc: any =
    typeof globalThis !== 'undefined' ? (globalThis as any).document : undefined;
  if (!doc) return;
  if (doc.getElementById(KEYFRAMES_ID)) return;

  const style = doc.createElement('style');
  style.id = KEYFRAMES_ID;
  style.textContent = `
    @keyframes dsDotGridDrift {
      0%   { background-position: 0px 0px; }
      100% { background-position: 24px 24px; }
    }
  `;
  doc.head.appendChild(style);
  /* eslint-enable @typescript-eslint/no-explicit-any */
}

export interface DotGridProps {
  /** Dot color (CSS color string) */
  color?: string;
  /** Dot radius in px (default: 1) */
  dotSize?: number;
  /** Distance between dot centers (default: 24) */
  spacing?: number;
  /** Animation duration in seconds (default: 4) */
  duration?: number;
}

/**
 * Animated dot grid overlay for marketing cards.
 *
 * Renders a repeating radial-gradient pattern with a gentle diagonal
 * drift animation. A vertical mask fades the dots out toward the
 * bottom so they don't compete with card content.
 *
 * Must be placed inside a `position: relative; overflow: hidden` parent.
 * Web-only — returns null on native.
 */
export const DotGrid: React.FC<DotGridProps> = ({
  color = 'rgba(255,255,255,0.35)',
  dotSize = 1.5,
  spacing = 20,
  duration = 4,
}) => {
  useEffect(() => {
    ensureKeyframes();
  }, []);

  if (Platform.OS !== 'web') return null;

  return React.createElement('div', {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 0,
      pointerEvents: 'none',
      backgroundImage: `radial-gradient(circle, ${color} ${dotSize}px, transparent ${dotSize}px)`,
      backgroundSize: `${spacing}px ${spacing}px`,
      maskImage:
        'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 70%)',
      WebkitMaskImage:
        'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 70%)',
      animation: `dsDotGridDrift ${duration}s linear infinite`,
    },
  });
};

DotGrid.displayName = 'DotGrid';
