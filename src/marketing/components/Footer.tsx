import React from 'react';
import { View, Platform } from 'react-native';
import { Text } from '../../primitives/Text';
import { Pressable } from '../../primitives/Pressable';
import { Divider } from '../../primitives/Divider';
import { marketing } from '../../tokens/colors';

export interface FooterColumn {
  title: string;
  links: { label: string; onPress?: () => void }[];
}

export interface FooterProps {
  /** Logo element */
  logo: React.ReactNode;
  /** Tagline below logo */
  tagline?: string;
  /** Link columns */
  columns: FooterColumn[];
  /** Copyright text */
  copyright?: string;
  /** Social links */
  socialLinks?: { label: string; icon?: React.ReactNode; onPress?: () => void }[];
}

const transition = Platform.select({
  web: { transitionProperty: 'opacity', transitionDuration: '200ms', transitionTimingFunction: 'ease' } as any,
  default: {},
});

/**
 * Multi-column footer for marketing pages.
 * Logo + tagline left, link columns right.
 * Divider + copyright/social row at bottom.
 */
export const Footer: React.FC<FooterProps> = ({
  logo,
  tagline,
  columns,
  copyright,
  socialLinks,
}) => (
  <View
    style={{
      backgroundColor: marketing.canvas,
      paddingHorizontal: 112,
      paddingTop: 64,
      paddingBottom: 48,
      gap: 48,
    }}
  >
    {/* Top row: logo + columns */}
    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
      <View style={{ gap: 16, maxWidth: 280 }}>
        {logo}
        {tagline && (
          <Text
            size={14}
            color={marketing.textSubtle}
            fontFamily="Figtree"
            lineHeight={14 * 1.6}
          >
            {tagline}
          </Text>
        )}
      </View>
      <View style={{ flexDirection: 'row', gap: 80 }}>
        {columns.map((col) => (
          <View key={col.title} style={{ gap: 16 }}>
            <Text
              size={13}
              color={marketing.textBody}
              fontFamily="Figtree"
              weight="600"
            >
              {col.title}
            </Text>
            {col.links.map((link) => (
              <Pressable
                key={link.label}
                onPress={link.onPress}
                style={({ hovered }: any) => [
                  { ...transition },
                  hovered && { opacity: 1 },
                ]}
              >
                {({ hovered }: any) => (
                  <Text
                    size={13}
                    color={hovered ? marketing.textBody : marketing.textMuted}
                    fontFamily="Figtree"
                  >
                    {link.label}
                  </Text>
                )}
              </Pressable>
            ))}
          </View>
        ))}
      </View>
    </View>

    <Divider />

    {/* Bottom row: copyright + social */}
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
      {copyright && (
        <Text size={12} color={marketing.textSubtle} fontFamily="Figtree">
          {copyright}
        </Text>
      )}
      {socialLinks && (
        <View style={{ flexDirection: 'row', gap: 20 }}>
          {socialLinks.map((link) => (
            <Pressable
              key={link.label}
              onPress={link.onPress}
              style={({ hovered }: any) => [
                { ...transition },
                hovered && { opacity: 0.7 },
              ]}
            >
              {link.icon ?? (
                <Text size={12} color={marketing.textMuted} fontFamily="Figtree">
                  {link.label}
                </Text>
              )}
            </Pressable>
          ))}
        </View>
      )}
    </View>
  </View>
);

Footer.displayName = 'Footer';
