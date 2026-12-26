import styled from 'styled-components/native';
import { SafeAreaView } from 'react-native-safe-area-context';

export const Container = styled(SafeAreaView)<{ $tv?: boolean }>`
  background-color: ${(p) => (p.$tv ? '#0d160b' : '#111e0e')};
  flex: 1;
`;

export const SectionWrap = styled.View`
  margin-top: 8px;
`;

export const TvLayout = styled.View`
  padding-bottom: 24px;
`;

export const TvHero = styled.View`
  margin-bottom: 8px;
`;

export const TvRail = styled.View`
  margin-top: 6px;
  padding-left: 10px;
`;

export const SectionTitle = styled.Text<{ $tv?: boolean }>`
  color: #fff;
  font-size: ${(p) => (p.$tv ? 28 : 20)}px;
  font-weight: bold;
  margin: ${(p) => (p.$tv ? '0 12px 14px 20px' : '0 12px 10px 12px')};
`;

export const StatusText = styled.Text<{ $tv?: boolean }>`
  color: #d7e4d2;
  text-align: ${(p) => (p.$tv ? 'left' : 'center')};
  margin: ${(p) => (p.$tv ? '16px 28px' : '16px')};
  font-size: ${(p) => (p.$tv ? 16 : 14)}px;
`;

export const RetryButton = styled.TouchableOpacity`
  align-self: center;
  min-height: 44px;
  padding: 10px 16px;
  border-radius: 10px;
  background-color: #2f4a29;
  justify-content: center;
  margin-bottom: 8px;
`;

export const RetryText = styled.Text`
  color: #fff;
  font-weight: 700;
`;
