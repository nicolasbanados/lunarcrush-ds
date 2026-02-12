import React from 'react';
import type { IconProps as PhosphorIconProps } from '@phosphor-icons/react';
import { marketing } from '../tokens/colors';

export interface IconProps {
  /** Phosphor icon component (e.g. Rocket, Lightning) */
  icon: React.ComponentType<PhosphorIconProps>;
  /** Icon size in pixels (default: 24) */
  size?: number;
  /** Icon color (default: marketing.textBody) */
  color?: string;
  /** Phosphor weight variant (default: 'regular') */
  weight?: 'thin' | 'light' | 'regular' | 'bold' | 'fill' | 'duotone';
}

/**
 * DS-themed wrapper around Phosphor Icons.
 * Applies default size, color, and weight from the design system.
 */
export const Icon: React.FC<IconProps> = ({
  icon: IconComponent,
  size = 24,
  color = marketing.textBody,
  weight = 'regular',
}) => <IconComponent size={size} color={color} weight={weight} />;

Icon.displayName = 'Icon';
