import styled from 'styled-components/native';

export const Container = styled.View<{ $tv?: boolean }>`
  min-height: ${(p) => (p.$tv ? 92 : 80)}px;
  background-color: ${(p) => (p.$tv ? '#142310' : '#233d1d')};
  flex-direction: row;
  justify-content: ${(p) => (p.$tv ? 'flex-start' : 'center')};
  align-items: center;
  padding-horizontal: ${(p) => (p.$tv ? 28 : 0)}px;
  border-bottom-width: ${(p) => (p.$tv ? 1 : 0)}px;
  border-bottom-color: rgba(183, 240, 168, 0.15);
`;

export const LogoText = styled.Text`
  color: #f4faf2;
  font-size: 30px;
  font-weight: 900;
  letter-spacing: 2px;
  margin-right: 28px;
`;

export const LogoAccent = styled.Text`
  color: #7ed957;
`;

export const CenterContent = styled.View<{ $tv?: boolean }>`
  flex: 1;
  flex-direction: row;
  align-items: center;
  justify-content: ${(p) => (p.$tv ? 'flex-start' : 'space-around')};
  padding-horizontal: ${(p) => (p.$tv ? 0 : 16)}px;
  gap: ${(p) => (p.$tv ? 10 : 0)}px;
`;

export const BtnMenu = styled.TouchableOpacity<{ $tv?: boolean; $focused?: boolean }>`
  min-width: 44px;
  min-height: 44px;
  padding: ${(p) => (p.$tv ? '10px 16px' : '8px')};
  align-items: center;
  justify-content: center;
  flex-direction: ${(p) => (p.$tv ? 'row' : 'column')};
  gap: ${(p) => (p.$tv ? 10 : 0)}px;
  border-radius: 10px;
  background-color: ${(p) => (p.$focused ? 'rgba(183,240,168,0.12)' : 'transparent')};
  border-width: ${(p) => (p.$tv ? 2 : 0)}px;
  border-color: ${(p) => (p.$focused ? '#b7f0a8' : 'transparent')};
`;

export const BtnLabel = styled.Text<{ $focused?: boolean }>`
  color: ${(p) => (p.$focused ? '#dff7d6' : '#e8f1e4')};
  font-size: 15px;
  font-weight: 700;
`;
