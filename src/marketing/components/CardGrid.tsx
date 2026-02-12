import React from 'react';
import { View, type ViewProps } from 'react-native';
import { sectionSpacing } from '../../tokens/spacing';

export interface CardGridProps extends ViewProps {
  /** Number of columns (default: 3) */
  columns?: number;
  /** Gap between items — defaults to sectionSpacing.cardGap (24px) */
  gap?: number;
}

/**
 * Centered card grid for marketing pages.
 *
 * Lays out children in equal-width columns. When the last row is
 * incomplete (e.g. 5 items in a 3-column grid) the remaining items
 * are centered rather than left-aligned.
 */
export const CardGrid: React.FC<CardGridProps> = ({
  columns = 3,
  gap = sectionSpacing.cardGap,
  style,
  children,
  ...rest
}) => {
  const items = React.Children.toArray(children);

  return (
    <View
      style={[
        {
          flexDirection: 'row',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap,
          width: '100%' as any,
        },
        style,
      ]}
      {...rest}
    >
      {items.map((child, i) => (
        <View
          key={(child as any).key ?? i}
          style={{
            /* Equal column width accounting for gaps */
            width: `calc((100% - ${(columns - 1) * gap}px) / ${columns})` as any,
          }}
        >
          {child}
        </View>
      ))}
    </View>
  );
};

CardGrid.displayName = 'CardGrid';
