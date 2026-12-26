import styled from 'styled-components/native';

export const BannerContainer = styled.View<{ $tv?: boolean }>`
  width: 100%;
  height: ${(p) => (p.$tv ? 460 : 300)}px;
  margin-top: ${(p) => (p.$tv ? 10 : 0)}px;
  margin-bottom: ${(p) => (p.$tv ? 18 : 0)}px;
  padding-horizontal: ${(p) => (p.$tv ? 28 : 0)}px;
`;

export const BannerImage = styled.ImageBackground<{ $tv?: boolean }>`
  width: 100%;
  height: 100%;
  justify-content: flex-end;
  border-radius: ${(p) => (p.$tv ? 22 : 0)}px;
  overflow: hidden;
  background-color: #22351d;
`;

export const Overlay = styled.View<{ $tv?: boolean }>`
  background-color: ${(p) => (p.$tv ? 'rgba(9, 16, 8, 0.38)' : 'rgba(0, 0, 0, 0.45)')};
  padding: ${(p) => (p.$tv ? 28 : 16)}px;
  min-height: ${(p) => (p.$tv ? '100%' : 'auto')};
  justify-content: flex-end;
`;

export const Meta = styled.Text<{ $tv?: boolean }>`
  color: #d5e6cc;
  font-size: ${(p) => (p.$tv ? 14 : 12)}px;
  font-weight: 700;
  text-transform: uppercase;
  margin-bottom: 8px;
`;

export const Title = styled.Text<{ $tv?: boolean }>`
  color: #fff;
  font-size: ${(p) => (p.$tv ? 40 : 22)}px;
  font-weight: bold;
  margin-bottom: ${(p) => (p.$tv ? 18 : 10)}px;
  max-width: ${(p) => (p.$tv ? '70%' : '100%')};
`;

export const Row = styled.View`
  flex-direction: row;
  align-items: center;
`;

export const Button = styled.TouchableOpacity<{ $focused?: boolean; $tv?: boolean; disabled?: boolean }>`
  background-color: ${(p) => (p.$focused ? '#b7f0a8' : '#fff')};
  padding: ${(p) => (p.$tv ? '14px 22px' : '10px 18px')};
  border-radius: 8px;
  align-self: flex-start;
  min-height: 44px;
  justify-content: center;
  opacity: ${(p) => (p.disabled ? 0.6 : 1)};
  border-width: 2px;
  border-color: ${(p) => (p.$focused ? '#ffffff' : 'transparent')};
`;

export const ButtonText = styled.Text<{ $tv?: boolean }>`
  color: #162012;
  font-weight: bold;
  font-size: ${(p) => (p.$tv ? 18 : 16)}px;
`;

export const PlayHint = styled.Text`
  color: #e6f2e1;
  margin-left: 14px;
  font-size: 15px;
`;
