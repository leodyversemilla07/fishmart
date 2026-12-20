import { Image, type ImageStyle } from 'expo-image';
import type { PropsWithChildren } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

type HeroBackgroundProps = PropsWithChildren<{
  style: StyleProp<ViewStyle>;
  imageStyle?: StyleProp<ImageStyle>;
}>;

export function HeroBackground({ children, style, imageStyle }: HeroBackgroundProps) {
  return (
    <View style={style}>
      <Image
        source={require('@/assets/images/hero.png')}
        contentFit="cover"
        style={[StyleSheet.absoluteFill, imageStyle]}
      />
      {children}
    </View>
  );
}
