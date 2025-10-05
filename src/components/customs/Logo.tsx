import React from 'react';
import { View } from 'react-native';
import type { SvgProps } from 'react-native-svg';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const LogoSvg = require('../../../assets/images/Logo.svg').default as React.ComponentType<SvgProps>;

interface LogoProps {
  size?: number; // Boyut verilmezse ebeveyn alanını doldurur
}

export default function Logo({ size }: LogoProps) {
  const widthProp: number | string = size ?? 40;
  const heightProp: number | string = size ?? 40;

  return (
    <View
      style={{
        width: widthProp,
        height: heightProp,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <LogoSvg width="80%" height="80%" preserveAspectRatio="xMidYMid meet" />
    </View>
  );
}
