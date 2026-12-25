import styled from 'styled-components/native';
import { SafeAreaView } from 'react-native-safe-area-context';

export const Container = styled(SafeAreaView)`flex:1; background-color:#111e0e;`;
export const Header = styled.View`padding:14px 16px; flex-direction:row; align-items:center; background-color:#1d3318;`;
export const BackBtn = styled.TouchableOpacity`min-height:44px; padding:10px 12px; background-color:#2f4a29; border-radius:8px; margin-right:10px; justify-content:center;`;
export const BackText = styled.Text`color:#fff; font-weight:700;`;
export const Title = styled.Text`color:#fff; font-size:20px; font-weight:bold;`;
export const Grid = styled.View`flex-direction:row; flex-wrap:wrap; justify-content:space-between;`;
export const Card = styled.TouchableOpacity`width:48.5%; height:140px; margin-bottom:12px; border-radius:12px; overflow:hidden; background-color:#22361d;`;
export const CardImage = styled.ImageBackground`flex:1; justify-content:flex-end;`;
export const Overlay = styled.View`background-color:rgba(0,0,0,0.38); padding:10px; min-height:100%; justify-content:flex-end;`;
export const CardText = styled.Text`color:#fff; font-size:16px; font-weight:800;`;
export const EmptyText = styled.Text`color:#d7e4d2; text-align:center; margin:20px 0;`;
