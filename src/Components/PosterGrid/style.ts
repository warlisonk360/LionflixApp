import styled from 'styled-components/native';
import { SafeAreaView } from 'react-native-safe-area-context';

export const Container = styled(SafeAreaView)<{ $tv?: boolean }>`
  flex: 1;
  background-color: #0d160b;
`;
export const Header = styled.View`
  padding: 14px 16px;
  background-color: #162513;
  border-bottom-width: 1px;
  border-bottom-color: rgba(255,255,255,0.06);
`;
export const HeaderTop = styled.View`flex-direction: row; align-items: center;`;
export const BackBtn = styled.TouchableOpacity`
  align-self: flex-start;
  min-height: 44px;
  padding: 10px 14px;
  background-color: #22381d;
  border-radius: 999px;
  margin-right: 12px;
  border: 1px solid rgba(183, 240, 168, 0.18);
  justify-content: center;
`;
export const BackText = styled.Text`color: #eaf5e6; font-weight: 800; font-size: 13px;`;
export const TitleBlock = styled.View`flex: 1;`;
export const Eyebrow = styled.Text`
  color: #b7d3ab;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1px;
  text-transform: uppercase;
  margin-bottom: 2px;
`;
export const Title = styled.Text`color: #f4faf2; font-size: 28px; font-weight: 800;`;
export const Sub = styled.Text`color: #c9d8c2; margin: 2px 2px 14px 2px; font-size: 13px; font-weight: 700;`;
export const Grid = styled.View`flex-direction: row; flex-wrap: wrap; justify-content: flex-start; padding-top: 6px;`;
export const MovieCard = styled.TouchableOpacity<{ $tv?: boolean }>`
  width: ${(p) => (p.$tv ? '23%' : '31.333%')};
  margin: ${(p) => (p.$tv ? '0 1% 18px 1%' : '0 1% 14px 1%')};
  background-color: #182516;
  border-radius: ${(p) => (p.$tv ? 10 : 10)}px;
  overflow: hidden;
  border: 1px solid rgba(255,255,255,0.08);
`;
export const PosterWrap = styled.View`width: 100%; aspect-ratio: 0.68; background-color: #22361d;`;
export const Poster = styled.Image`width: 100%; height: 100%;`;
export const PosterFallback = styled.View`flex: 1; align-items: center; justify-content: center; padding: 10px;`;
export const CardInfo = styled.View<{ $tv?: boolean }>`
  min-height: ${(p) => (p.$tv ? 52 : 42)}px;
  padding: ${(p) => (p.$tv ? '10px 8px' : '8px 6px')};
  align-items: center;
  justify-content: center;
  background-color: #141f12;
  border-top-width: 1px;
  border-top-color: rgba(255,255,255,0.06);
`;
export const MovieName = styled.Text<{ $tv?: boolean }>`
  color: #eef6ea;
  font-size: ${(p) => (p.$tv ? 13 : 11)}px;
  line-height: ${(p) => (p.$tv ? 18 : 15)}px;
  text-align: center;
  font-weight: 700;
`;
export const Pager = styled.View`
  margin-top: 8px;
  padding: 14px 4px 8px 4px;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
`;
export const PagerBtn = styled.TouchableOpacity<{ disabled?: boolean }>`
  background-color: ${(p) => (p.disabled ? '#1a2418' : '#2f5a2a')};
  padding: 13px 18px;
  min-height: 48px;
  border-radius: 10px;
  min-width: 112px;
  align-items: center;
  justify-content: center;
  border: 1px solid ${(p) => (p.disabled ? '#2a3a27' : '#3f7a38')};
`;
export const PagerText = styled.Text<{ $muted?: boolean; $disabled?: boolean }>`
  color: ${(p) => (p.$muted ? '#d7e4d2' : p.$disabled ? '#9aab95' : '#f3fbf0')};
  font-weight: 800;
  font-size: 13px;
`;
export const EmptyText = styled.Text`color: #d7e4d2; text-align: center; margin: 28px 0;`;
