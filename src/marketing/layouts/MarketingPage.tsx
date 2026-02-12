import React from 'react';
import { ScrollView, View, Platform, type ViewStyle } from 'react-native';
import { marketing } from '../../tokens/colors';

export interface MarketingPageProps {
  children: React.ReactNode;
  /** Background color (default: marketing canvas) */
  bg?: string;
}

/**
 * Full-page shell for marketing landing pages.
 * Sets the dark canvas background, applies font family on web,
 * and wraps content in a scrollable container.
 */
export const MarketingPage: React.FC<MarketingPageProps> = ({
  children,
  bg = marketing.canvas,
}) => {
  const baseStyle: ViewStyle = {
    flex: 1,
    backgroundColor: bg,
  };

  return (
    <ScrollView
      style={baseStyle as any}
      contentContainerStyle={{ flexGrow: 1 }}
    >
      <View style={{ flex: 1 }}>
        {children}
      </View>
    </ScrollView>
  );
};

MarketingPage.displayName = 'MarketingPage';
