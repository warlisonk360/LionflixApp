import styled from "styled-components/native";
import { ImageBackground, Text, TouchableOpacity, View } from 'react-native';

export const BannerContainer = styled(View)<{ $tv?: boolean }>`
  justify-content: center;
  align-items: center;
  margin: ${(p) => (p.$tv ? '18px 28px 10px 28px' : '10px 12px 6px 12px')};
  border-radius: ${(p) => (p.$tv ? 20 : 14)}px;
  overflow: hidden;
`;

export const BannerImage = styled(ImageBackground)<{ $tv?: boolean }>`
  width: 100%;
  min-height: ${(p) => (p.$tv ? 430 : 220)}px;
  justify-content: flex-end;
`;

export const Overlay = styled(View)<{ $tv?: boolean }>`
  background-color: rgba(0, 0, 0, 0.42);
  padding: ${(p) => (p.$tv ? '32px 32px 28px 32px' : '16px')};
`;

export const Meta = styled(Text)<{ $tv?: boolean }>`
  color: #b7f0a8;
  font-size: ${(p) => (p.$tv ? 15 : 12)}px;
  font-weight: 800;
  margin-bottom: 6px;
  text-transform: uppercase;
  letter-spacing: 1px;
`;

export const Title = styled(Text)<{ $tv?: boolean }>`
  color: #fff;
  font-size: ${(p) => (p.$tv ? 44 : 24)}px;
  font-weight: bold;
  max-width: ${(p) => (p.$tv ? '70%' : '100%')};
`;

export const Row = styled(View)`
  flex-direction: row;
  align-items: center;
  margin-top: 0px;
`;

export const Button = styled(TouchableOpacity)<{ $tv?: boolean; $focused?: boolean }>`
  background-color: ${(p) => (p.$focused ? '#b7f0a8' : '#e8f5e3')};
  padding: ${(p) => (p.$tv ? '14px 28px' : '10px 16px')};
  border-radius: 10px;
  margin-top: ${(p) => (p.$tv ? 18 : 12)}px;
  align-self: flex-start;
  opacity: ${(p) => ((p as any).disabled ? 0.6 : 1)};
  border-width: 2px;
  border-color: ${(p) => (p.$focused ? '#ffffff' : 'transparent')};
`;

export const ButtonText = styled(Text)<{ $tv?: boolean }>`
  color: #1a2d14;
  font-size: ${(p) => (p.$tv ? 18 : 14)}px;
  font-weight: bold;
`;

export const PlayHint = styled(Text)`
  color: #dcebd7;
  margin-left: 16px;
  margin-top: 18px;
  font-size: 15px;
`;
