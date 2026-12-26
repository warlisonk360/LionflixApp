import styled from 'styled-components/native';

export const Container = styled.View<{ $tv?: boolean }>`
  min-height: ${(p) => (p.$tv ? 96 : 84)}px;
  background-color: ${(p) => (p.$tv ? '#13240f' : '#1a3215')};
  flex-direction: row;
  justify-content: ${(p) => (p.$tv ? 'flex-start' : 'center')};
  align-items: center;
  padding-horizontal: ${(p) => (p.$tv ? 28 : 10)}px;
  border-bottom-width: 1px;
  border-bottom-color: rgba(126, 217, 87, 0.22);
  shadow-color: #000;
  shadow-opacity: 0.18;
  shadow-radius: 8px;
  shadow-offset: 0px 3px;
  elevation: 6;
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
  justify-content: center;
  padding-horizontal: ${(p) => (p.$tv ? 0 : 2)}px;
  gap: ${(p) => (p.$tv ? 12 : 6)}px;
`;

export const BtnMenu = styled.TouchableOpacity<{ $tv?: boolean; $focused?: boolean }>`
  min-width: ${(p) => (p.$tv ? 120 : 56)}px;
  min-height: 48px;
  padding: ${(p) => (p.$tv ? '10px 14px' : '8px 6px')};
  align-items: center;
  justify-content: center;
  flex-direction: ${(p) => (p.$tv ? 'row' : 'column')};
  gap: ${(p) => (p.$tv ? 10 : 4)}px;
  border-radius: 14px;
  background-color: ${(p) => (p.$focused ? 'rgba(126,217,87,0.16)' : 'transparent')};
  border-width: ${(p) => (p.$focused ? 1.5 : 1)}px;
  border-color: ${(p) => (p.$focused ? '#8fe06a' : 'transparent')};
`;

export const IconBadge = styled.View<{ $tv?: boolean; $focused?: boolean }>`
  width: ${(p) => (p.$tv ? 40 : 46)}px;
  height: ${(p) => (p.$tv ? 40 : 46)}px;
  border-radius: ${(p) => (p.$tv ? 10 : 14)}px;
  align-items: center;
  justify-content: center;
  background-color: ${(p) => (p.$focused ? 'rgba(126,217,87,0.22)' : 'rgba(255,255,255,0.06)')};
  border-width: 1px;
  border-color: ${(p) => (p.$focused ? 'rgba(183,240,168,0.55)' : 'rgba(255,255,255,0.08)')};
`;

export const BtnLabel = styled.Text<{ $focused?: boolean; $tv?: boolean }>`
  color: ${(p) => (p.$focused ? '#dff7d6' : '#dce9d6')};
  font-size: ${(p) => (p.$tv ? 15 : 11)}px;
  font-weight: 700;
  letter-spacing: 0.2px;
`;
