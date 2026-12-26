import styled from 'styled-components/native';
import { SafeAreaView } from 'react-native-safe-area-context';

export const Container = styled(SafeAreaView)<{ $tv?: boolean }>`
  flex: 1;
  background-color: #0d160b;
`;
export const Background = styled.ImageBackground`
  flex: 1;
`;
export const DarkOverlay = styled.View<{ $tv?: boolean }>`
  flex: 1;
  background-color: ${(p) => (p.$tv ? 'rgba(10,16,9,0.72)' : 'rgba(10,16,9,0.68)')};
`;
export const Layout = styled.View`
  flex-direction: row;
  padding: 28px;
  gap: 28px;
  align-items: flex-start;
  flex: 1;
`;
export const PosterCol = styled.View`width: 340px;`;
export const InfoCol = styled.View`flex: 1; padding-top: 10px;`;
export const BannerImage = styled.Image<{ $tv?: boolean }>`
  width: ${(p) => (p.$tv ? 340 : '100%')};
  height: ${(p) => (p.$tv ? 500 : 420)}px;
  background-color: #22351d;
  border-radius: ${(p) => (p.$tv ? 16 : 0)}px;
  border-width: ${(p) => (p.$tv ? 1 : 0)}px;
  border-color: rgba(255,255,255,0.12);
`;
export const PosterFallback = styled.View<{ $tv?: boolean }>`
  width: ${(p) => (p.$tv ? 340 : '100%')};
  height: ${(p) => (p.$tv ? 500 : 260)}px;
  background-color: #22351d;
  align-items: center;
  justify-content: center;
  border-radius: ${(p) => (p.$tv ? 16 : 0)}px;
`;
export const Content = styled.View<{ $tv?: boolean }>`
  padding: ${(p) => (p.$tv ? 0 : 20)}px;
  padding-top: ${(p) => (p.$tv ? 0 : 28)}px;
  padding-bottom: ${(p) => (p.$tv ? 0 : 28)}px;
  justify-content: ${(p) => (p.$tv ? 'flex-start' : 'flex-end')};
  flex: 1;
`;
export const Title = styled.Text<{ $tv?: boolean }>`
  color: #fff;
  font-size: ${(p) => (p.$tv ? 42 : 32)}px;
  font-weight: bold;
  margin-bottom: 8px;
  text-shadow-color: rgba(0,0,0,0.6);
  text-shadow-offset: 0px 2px;
  text-shadow-radius: 6px;
`;
export const Meta = styled.Text<{ $tv?: boolean }>`
  color: #d5e6cc;
  font-size: ${(p) => (p.$tv ? 18 : 14)}px;
  margin-bottom: 16px;
`;
export const Overview = styled.Text<{ $tv?: boolean }>`
  color: #f0f6ed;
  font-size: ${(p) => (p.$tv ? 18 : 15)}px;
  line-height: ${(p) => (p.$tv ? 30 : 22)}px;
  margin-bottom: 22px;
  max-width: ${(p) => (p.$tv ? 900 : 9999)}px;
`;
export const Button = styled.TouchableOpacity<{ $focused?: boolean; $tv?: boolean; disabled?: boolean }>`
  background-color: ${(p) => (p.$focused ? '#b7f0a8' : '#e8f5e3')};
  padding: ${(p) => (p.$tv ? '16px 28px' : '14px 18px')};
  min-height: 48px;
  border-radius: 10px;
  align-items: center;
  justify-content: center;
  align-self: flex-start;
  min-width: ${(p) => (p.$tv ? 220 : 0)}px;
  opacity: ${(p) => (p.disabled ? 0.6 : 1)};
  border-width: 2px;
  border-color: ${(p) => (p.$focused ? '#fff' : 'transparent')};
`;
export const ButtonText = styled.Text<{ $tv?: boolean }>`
  color: #1a2d14;
  font-size: ${(p) => (p.$tv ? 18 : 16)}px;
  font-weight: bold;
`;
export const ButtonGhost = styled.TouchableOpacity<{ $focused?: boolean; $tv?: boolean }>`
  min-height: 48px;
  padding: ${(p) => (p.$tv ? '14px 24px' : '14px 18px')};
  border-radius: 10px;
  align-items: center;
  justify-content: center;
  margin-top: 12px;
  align-self: flex-start;
  border: 2px solid ${(p) => (p.$focused ? '#b7f0a8' : 'rgba(232,245,227,0.45)')};
  background-color: ${(p) => (p.$focused ? 'rgba(183,240,168,0.08)' : 'rgba(0,0,0,0.15)')};
`;
export const ButtonGhostText = styled.Text<{ $tv?: boolean }>`
  color: #e8f5e3;
  font-size: ${(p) => (p.$tv ? 17 : 15)}px;
  font-weight: 600;
`;
export const StatusText = styled.Text<{ $tv?: boolean }>`
  color: #d7e4d2;
  margin-bottom: 10px;
  font-size: ${(p) => (p.$tv ? 16 : 14)}px;
`;
