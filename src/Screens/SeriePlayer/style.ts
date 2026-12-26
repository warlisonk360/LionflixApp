import styled from 'styled-components/native';

export const EpInfo = styled.Text<{ $tv?: boolean }>`
  color: #d6e6cf;
  padding: ${(p) => (p.$tv ? '10px 24px' : '10px 14px')};
  background-color: #101a0e;
  font-size: ${(p) => (p.$tv ? 16 : 14)}px;
`;
export const NavRow = styled.View<{ $tv?: boolean }>`
  flex-direction: row;
  justify-content: space-between;
  padding: ${(p) => (p.$tv ? '12px 24px' : '12px 14px')};
  gap: 12px;
  background-color: #101a0e;
`;
export const NavBtn = styled.TouchableOpacity<{ $focused?: boolean; $tv?: boolean; disabled?: boolean }>`
  flex: 1;
  min-height: 48px;
  background-color: ${(p) => (p.disabled ? '#2a3328' : p.$focused ? '#b7f0a8' : '#dff0d8')};
  padding: 12px;
  border-radius: 10px;
  align-items: center;
  justify-content: center;
  border-width: 2px;
  border-color: ${(p) => (p.$focused ? '#fff' : 'transparent')};
`;
export const NavBtnText = styled.Text<{ $disabled?: boolean }>`
  color: ${(p) => (p.$disabled ? '#8a9487' : '#1a2d14')};
  font-weight: 700;
  font-size: 16px;
`;
