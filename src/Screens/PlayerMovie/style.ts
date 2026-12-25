import styled from 'styled-components/native';
import { SafeAreaView } from 'react-native-safe-area-context';

export const Container = styled(SafeAreaView)<{ $tv?: boolean }>`
  flex: 1;
  background-color: #000;
`;
export const Header = styled.View<{ $tv?: boolean }>`
  padding: ${(p) => (p.$tv ? '16px 24px' : '12px 14px')};
  flex-direction: row;
  align-items: center;
  background-color: #172512;
`;
export const BackBtn = styled.TouchableOpacity<{ $focused?: boolean; $tv?: boolean }>`
  min-height: 44px;
  padding: ${(p) => (p.$tv ? '10px 16px' : '10px 12px')};
  background-color: ${(p) => (p.$focused ? '#3d6a35' : '#2f4a29')};
  border-radius: 8px;
  margin-right: 10px;
  justify-content: center;
  border-width: 2px;
  border-color: ${(p) => (p.$focused ? '#b7f0a8' : 'transparent')};
`;
export const BackText = styled.Text<{ $tv?: boolean }>`
  color: #fff;
  font-weight: 700;
  font-size: ${(p) => (p.$tv ? 16 : 14)}px;
`;
export const Title = styled.Text<{ $tv?: boolean }>`
  color: #fff;
  font-size: ${(p) => (p.$tv ? 22 : 16)}px;
  font-weight: 700;
  flex: 1;
`;
export const Center = styled.View<{ $tv?: boolean }>`
  flex: 1;
  align-items: center;
  justify-content: center;
  padding: ${(p) => (p.$tv ? 32 : 24)}px;
  background-color: #0b120a;
`;
export const Msg = styled.Text<{ $tv?: boolean }>`
  color: #dbe8d6;
  margin-top: 10px;
  text-align: center;
  line-height: ${(p) => (p.$tv ? 30 : 22)}px;
  font-size: ${(p) => (p.$tv ? 18 : 15)}px;
  max-width: ${(p) => (p.$tv ? 800 : 500)}px;
`;
export const OpenBtn = styled.TouchableOpacity<{ $focused?: boolean; $tv?: boolean }>`
  margin-top: 18px;
  min-height: 48px;
  background-color: ${(p) => (p.$focused ? '#b7f0a8' : '#dff0d8')};
  padding: ${(p) => (p.$tv ? '14px 22px' : '12px 16px')};
  border-radius: 10px;
  justify-content: center;
  border-width: 2px;
  border-color: ${(p) => (p.$focused ? '#fff' : 'transparent')};
`;
export const OpenBtnText = styled.Text<{ $tv?: boolean }>`
  color: #1a2d14;
  font-weight: 800;
  font-size: ${(p) => (p.$tv ? 16 : 14)}px;
`;
export const PlayerWrap = styled.View`
  flex: 1;
  background-color: #000;
`;
