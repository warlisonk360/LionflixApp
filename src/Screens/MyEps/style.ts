import styled from 'styled-components/native';
import { SafeAreaView } from 'react-native-safe-area-context';

export const Container = styled(SafeAreaView)`
  flex: 1;
  background-color: #111e0e;
`;
export const Header = styled.View`
  padding: 14px 16px;
  flex-direction: row;
  align-items: center;
  background-color: #1d3318;
`;
export const BackBtn = styled.TouchableOpacity`
  min-height: 44px;
  padding: 10px 12px;
  background-color: #2f4a29;
  border-radius: 8px;
  margin-right: 10px;
  justify-content: center;
`;
export const BackText = styled.Text`color:#fff; font-weight:700;`;
export const Title = styled.Text`color:#fff; font-size:20px; font-weight:bold; flex:1;`;
export const Sub = styled.Text`color:#cfe0c8; margin: 10px 14px;`;
export const SeasonRow = styled.View`flex-direction: row; gap: 8px;`;
export const SeasonChip = styled.TouchableOpacity<{ $active?: boolean }>`
  min-height: 44px;
  min-width: 44px;
  padding: 10px 14px;
  border-radius: 999px;
  background-color: ${(p: any) => (p.$active ? '#dff0d8' : '#22361d')};
  border: 1px solid #3a5a31;
  align-items: center;
  justify-content: center;
`;
export const SeasonChipText = styled.Text<{ $active?: boolean }>`
  color: ${(p: any) => (p.$active ? '#1a2d14' : '#edf5e9')};
  font-weight: 700;
`;
export const EpCard = styled.TouchableOpacity`
  background-color: #1a2a16;
  border-radius: 10px;
  min-height: 56px;
  padding: 14px;
  margin-bottom: 10px;
  border: 1px solid #2e4328;
`;
export const EpTitle = styled.Text`color:#fff; font-size:15px; font-weight:700;`;
export const EpMeta = styled.Text`color:#b9ccb2; margin-top: 4px;`;
export const EmptyText = styled.Text`color:#d7e4d2; text-align:center; margin-top: 20px;`;
