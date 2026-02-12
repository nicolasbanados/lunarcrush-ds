import React, { useState, useCallback } from 'react';
import { View, Platform } from 'react-native';
import { Text } from '../../primitives/Text';
import { Pressable } from '../../primitives/Pressable';
import { brand, marketing } from '../../tokens/colors';
import { radii } from '../../tokens/radii';

/* ─── Shared transition helper ──────────────────────────────────── */

const transition = Platform.select({
  web: {
    transitionProperty: 'background-color, border-color, color, opacity',
    transitionDuration: '200ms',
    transitionTimingFunction: 'ease',
  } as any,
  default: {},
});

/* ─── Public interfaces ─────────────────────────────────────────── */

/** A single item within a NavLink dropdown. */
export interface NavLinkChild {
  label: string;
  href?: string;
  onPress?: () => void;
}

/** A top-level navigation link, optionally with dropdown children. */
export interface NavLink {
  label: string;
  href?: string;
  onPress?: () => void;
  /** Submenu items — renders a dropdown on hover when present. */
  children?: NavLinkChild[];
}

export interface NavbarProps {
  /** Logo element rendered on the left. */
  logo: React.ReactNode;
  /** Centre navigation links. Supports optional dropdown children. */
  links?: NavLink[];
  /** Primary CTA button on the right. */
  cta?: {
    label: string;
    onPress?: () => void;
  };
  /** Secondary login button on the right (rendered as outline). */
  loginLink?: {
    label: string;
    onPress?: () => void;
  };
}

/* ─── Sub-components ────────────────────────────────────────────── */

/** Dropdown menu panel rendered beneath a NavItem on hover. */
const NavDropdown: React.FC<{
  items: NavLinkChild[];
  visible: boolean;
}> = ({ items, visible }) => (
  <div
    style={{
      position: 'absolute',
      top: '100%',
      left: '50%',
      transform: 'translateX(-50%)',
      paddingTop: 12,
      opacity: visible ? 1 : 0,
      pointerEvents: (visible ? 'auto' : 'none') as any,
      transition: 'opacity 200ms ease',
      zIndex: 200,
    }}
  >
    <div
      style={{
        background: marketing.card,
        border: `1px solid ${marketing.border}`,
        borderRadius: radii.md,
        padding: '8px 0',
        minWidth: 200,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {items.map((item) => (
        <NavDropdownItem key={item.label} item={item} />
      ))}
    </div>
  </div>
);

/** A single row inside a NavDropdown. */
const NavDropdownItem: React.FC<{ item: NavLinkChild }> = ({ item }) => (
  <Pressable
    onPress={item.onPress}
    style={({ hovered }: any) => [
      {
        paddingHorizontal: 24,
        paddingVertical: 12,
        ...transition,
      },
      hovered && { backgroundColor: marketing.cardHighlight },
    ]}
  >
    {({ hovered }: any) => (
      <Text
        size={14}
        color={hovered ? marketing.textHeading : marketing.textBody}
        fontFamily="Figtree"
        weight="500"
        align="center"
      >
        {item.label}
      </Text>
    )}
  </Pressable>
);

/** A single top-level nav link with optional dropdown. */
const NavItem: React.FC<{ link: NavLink }> = ({ link }) => {
  const [open, setOpen] = useState(false);
  const hasChildren = link.children && link.children.length > 0;

  const handleEnter = useCallback(() => {
    if (hasChildren) setOpen(true);
  }, [hasChildren]);

  const handleLeave = useCallback(() => {
    if (hasChildren) setOpen(false);
  }, [hasChildren]);

  return (
    <div
      style={{ position: 'relative' }}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <Pressable
        onPress={link.onPress}
        style={({ hovered }: any) => [
          { ...transition, flexDirection: 'row', alignItems: 'center', gap: 6 },
          hovered && { opacity: 1 },
        ]}
      >
        {({ hovered }: any) => (
          <>
            <Text
              size={14}
              color={hovered || open ? marketing.textHeading : marketing.textBody}
              fontFamily="Figtree"
              weight="500"
            >
              {link.label}
            </Text>
            {hasChildren && (
              <Text
                size={10}
                color={hovered || open ? marketing.textHeading : marketing.textBody}
                fontFamily="Figtree"
              >
                ▾
              </Text>
            )}
          </>
        )}
      </Pressable>

      {hasChildren && (
        <NavDropdown items={link.children!} visible={open} />
      )}
    </div>
  );
};

/** Secondary (outline) action button. */
const NavButtonSecondary: React.FC<{ label: string; onPress?: () => void }> = ({
  label,
  onPress,
}) => (
  <Pressable
    onPress={onPress}
    style={({ hovered }: any) => [
      {
        borderWidth: 1,
        borderColor: brand.purple,
        backgroundColor: marketing.surface,
        paddingHorizontal: 24,
        paddingVertical: 10,
        borderRadius: radii.sm,
        ...transition,
      },
      hovered && {
        borderColor: brand.purpleHover,
        backgroundColor: marketing.cardHighlight,
      },
    ]}
  >
    <Text
      size={14}
      color={marketing.textBody}
      fontFamily="Figtree"
      weight="600"
      transform="uppercase"
    >
      {label}
    </Text>
  </Pressable>
);

/** Primary CTA button. */
const NavButtonPrimary: React.FC<{ label: string; onPress?: () => void }> = ({
  label,
  onPress,
}) => (
  <Pressable
    onPress={onPress}
    style={({ hovered }: any) => [
      {
        backgroundColor: brand.purple,
        paddingHorizontal: 24,
        paddingVertical: 10,
        borderRadius: radii.sm,
        ...transition,
      },
      hovered && {
        backgroundColor: brand.purpleHover,
      },
    ]}
  >
    <Text
      size={14}
      color={brand.white}
      fontFamily="Figtree"
      weight="600"
      transform="uppercase"
    >
      {label}
    </Text>
  </Pressable>
);

/* ─── Main component ────────────────────────────────────────────── */

/**
 * Top navigation bar for marketing pages.
 *
 * Three-zone layout: logo (left), links (centre), actions (right).
 * Links support optional dropdown menus via the `children` property.
 */
export const Navbar: React.FC<NavbarProps> = ({
  logo,
  links = [],
  cta,
  loginLink,
}) => (
  <View
    style={{
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 80,
      paddingVertical: 24,
      width: '100%',
      zIndex: 100,
    }}
  >
    {/* Left: Logo */}
    <View style={{ flex: 1 }}>
      {logo}
    </View>

    {/* Centre: Nav links */}
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 32 }}>
      {links.map((link) => (
        <NavItem key={link.label} link={link} />
      ))}
    </View>

    {/* Right: Action buttons */}
    <View
      style={{
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end',
        gap: 12,
      }}
    >
      {loginLink && (
        <NavButtonSecondary label={loginLink.label} onPress={loginLink.onPress} />
      )}
      {cta && (
        <NavButtonPrimary label={cta.label} onPress={cta.onPress} />
      )}
    </View>
  </View>
);

Navbar.displayName = 'Navbar';
