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
export const Title = styled.Text<{ $tv?: boolean }>`color:#fff; font-size:${(p)=>(p.$tv ? 30 : 20)}px; font-weight:bold;`;
export const InputRow = styled.View<{ $tv?: boolean }>`
  flex-direction: row;
  padding: ${(p) => (p.$tv ? '18px 28px' : '12px')};
  gap: 10px;
`;
export const SearchInput = styled.TextInput<{ $tv?: boolean; $focused?: boolean }>`
  flex: 1;
  min-height: ${(p) => (p.$tv ? 58 : 48)}px;
  background-color: #1e2f19;
  color: #fff;
  padding: 12px 14px;
  border-radius: 10px;
  border: 2px solid ${(p) => (p.$focused ? '#7FFFE1' : '#35512d')};
  font-size: ${(p) => (p.$tv ? 18 : 14)}px;
`;
export const SearchButton = styled.TouchableOpacity<{ $focused?: boolean; $tv?: boolean; disabled?: boolean }>`
  min-height: ${(p) => (p.$tv ? 58 : 48)}px;
  min-width: ${(p) => (p.$tv ? 80 : 52)}px;
  background-color: ${(p) => (p.$focused ? '#b7f0a8' : '#dff0d8')};
  padding: 12px 18px;
  border-radius: 10px;
  justify-content: center;
  align-items: center;
  opacity: ${(p) => (p.disabled ? 0.7 : 1)};
  border-width: 2px;
  border-color: ${(p) => (p.$focused ? '#7FFFE1' : 'transparent')};
`;
export const SearchButtonText = styled.Text<{ $tv?: boolean }>`
  color: #1a2d14;
  font-weight: 700;
  font-size: ${(p) => (p.$tv ? 17 : 14)}px;
`;
export const ResultItem = styled.TouchableOpacity<{ $focused?: boolean; $tv?: boolean }>`
  background-color: ${(p) => (p.$focused ? '#223a1d' : '#1a2a16')};
  border-radius: 12px;
  padding: ${(p) => (p.$tv ? 14 : 10)}px;
  margin-bottom: 10px;
  border-width: 2px;
  border-color: ${(p) => (p.$focused ? '#b7f0a8' : 'transparent')};
`;
export const Row = styled.View`
  flex-direction: row;
  align-items: center;
`;
export const Poster = styled.Image<{ $tv?: boolean }>`
  width: ${(p) => (p.$tv ? 84 : 56)}px;
  height: ${(p) => (p.$tv ? 126 : 84)}px;
  border-radius: 8px;
  margin-right: 12px;
  background-color: #2a3a25;
`;
export const PosterFallback = styled.View<{ $tv?: boolean }>`
  width: ${(p) => (p.$tv ? 84 : 56)}px;
  height: ${(p) => (p.$tv ? 126 : 84)}px;
  border-radius: 8px;
  margin-right: 12px;
  background-color: #2a3a25;
`;
export const ResultText = styled.Text<{ $tv?: boolean }>`
  color: #fff;
  font-size: ${(p) => (p.$tv ? 20 : 16)}px;
  flex: 1;
`;
export const EmptyText = styled.Text<{ $tv?: boolean }>`
  color: #cfe0c8;
  text-align: center;
  margin-top: 30px;
  padding: 0 20px;
  font-size: ${(p) => (p.$tv ? 18 : 14)}px;
`;
