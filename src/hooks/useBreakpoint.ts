import { useState, useEffect } from 'react';
import { Dimensions } from 'react-native';
import { marketingBreakpoints } from '../tokens/breakpoints';

export type MarketingBreakpoint = 'sm' | 'md' | 'lg' | 'xl';

function getBreakpoint(width: number): MarketingBreakpoint {
  if (width < marketingBreakpoints.sm) return 'sm';
  if (width < marketingBreakpoints.md) return 'md';
  if (width < marketingBreakpoints.lg) return 'lg';
  return 'xl';
}

/**
 * Returns the current marketing breakpoint name based on window width.
 * Updates on resize (web) or Dimensions change (native).
 */
export function useBreakpoint(): MarketingBreakpoint {
  const [bp, setBp] = useState<MarketingBreakpoint>(() =>
    getBreakpoint(Dimensions.get('window').width),
  );

  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', ({ window }) => {
      setBp(getBreakpoint(window.width));
    });
    return () => subscription.remove();
  }, []);

  return bp;
}

/** Utility: returns true when current breakpoint is at or above the given size */
export function useIsAbove(minBp: MarketingBreakpoint): boolean {
  const bp = useBreakpoint();
  const order: MarketingBreakpoint[] = ['sm', 'md', 'lg', 'xl'];
  return order.indexOf(bp) >= order.indexOf(minBp);
}
