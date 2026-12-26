import styled from 'styled-components/native';
import { SafeAreaView } from 'react-native-safe-area-context';

export const Container = styled(SafeAreaView)<{ $tv?: boolean }>`
  flex: 1;
  background-color: ${(p) => (p.$tv ? '#0d160b' : '#111e0e')};
`;
export const Header = styled.View<{ $tv?: boolean }>`
  padding: ${(p) => (p.$tv ? '20px 28px' : '14px 16px')};
  flex-direction: row;
  align-items: center;
  background-color: #1d3318;
`;
export const BackBtn = styled.TouchableOpacity<{ $focused?: boolean; $tv?: boolean }>`
  min-height: 44px;
  padding: ${(p) => (p.$tv ? '12px 18px' : '10px 12px')};
  background-color: ${(p) => (p.$focused ? '#3d6a35' : '#2f4a29')};
  border-radius: 8px;
  margin-right: 10px;
  justify-content: center;
  border-width: 2px;
  border-color: ${(p) => (p.$focused ? '#b7f0a8' : 'transparent')};
`;
export const BackText = styled.Text<{ $tv?: boolean }>`color:#fff; font-weight:700; font-size:${(p)=>(p.$tv ? 16 : 14)}px;`;
export const Title = styled.Text<{ $tv?: boolean }>`color:#fff; font-size:${(p)=>(p.$tv ? 30 : 20)}px; font-weight:bold; flex:1;`;
export const Sub = styled.Text<{ $tv?: boolean }>`color:#cfe0c8; margin:${(p)=>(p.$tv ? '14px 28px' : '10px 14px')}; font-size:${(p)=>(p.$tv ? 18 : 14)}px;`;
export const SeasonChip = styled.TouchableOpacity<{ $active?: boolean; $focused?: boolean; $tv?: boolean }>`
  min-height: 44px;
  min-width: 44px;
  padding: ${(p) => (p.$tv ? '12px 18px' : '10px 14px')};
  border-radius: 999px;
  background-color: ${(p) => (p.$active ? '#dff0d8' : p.$focused ? '#2f4a29' : '#22361d')};
  border: 2px solid ${(p) => (p.$focused ? '#b7f0a8' : '#3a5a31')};
  align-items: center;
  justify-content: center;
`;
export const SeasonChipText = styled.Text<{ $active?: boolean; $tv?: boolean }>`
  color: ${(p) => (p.$active ? '#1a2d14' : '#edf5e9')};
  font-weight: 700;
  font-size: ${(p) => (p.$tv ? 16 : 14)}px;
`;
export const EpCard = styled.TouchableOpacity<{ $focused?: boolean; $tv?: boolean }>`
  background-color: ${(p) => (p.$focused ? '#22361d' : '#1a2a16')};
  border-radius: 10px;
  min-height: 56px;
  padding: ${(p) => (p.$tv ? 18 : 14)}px;
  margin-bottom: 10px;
  border: 2px solid ${(p) => (p.$focused ? '#b7f0a8' : '#2e4328')};
`;
export const EpTitle = styled.Text<{ $tv?: boolean }>`color:#fff; font-size:${(p)=>(p.$tv ? 18 : 15)}px; font-weight:700;`;
export const EpMeta = styled.Text<{ $tv?: boolean }>`color:#b9ccb2; margin-top: 4px; font-size:${(p)=>(p.$tv ? 15 : 13)}px;`;
export const EmptyText = styled.Text<{ $tv?: boolean }>`color:#d7e4d2; text-align:center; margin-top: 20px; font-size:${(p)=>(p.$tv ? 18 : 14)}px;`;
