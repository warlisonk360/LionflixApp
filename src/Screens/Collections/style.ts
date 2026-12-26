import styled from 'styled-components/native';
import { SafeAreaView } from 'react-native-safe-area-context';

export const Container = styled(SafeAreaView)<{ $tv?: boolean }>`flex:1; background-color:${(p)=>(p.$tv ? '#0d160b' : '#111e0e')};`;
export const Header = styled.View<{ $tv?: boolean }>`padding:${(p)=>(p.$tv ? '20px 28px' : '14px 16px')}; flex-direction:row; align-items:center; background-color:#1d3318;`;
export const BackBtn = styled.TouchableOpacity<{ $focused?: boolean; $tv?: boolean }>`min-height:44px; padding:${(p)=>(p.$tv ? '12px 18px' : '10px 12px')}; background-color:${(p)=>(p.$focused ? '#3d6a35' : '#2f4a29')}; border-radius:8px; margin-right:10px; justify-content:center; border-width:2px; border-color:${(p)=>(p.$focused ? '#b7f0a8' : 'transparent')};`;
export const BackText = styled.Text<{ $tv?: boolean }>`color:#fff; font-weight:700; font-size:${(p)=>(p.$tv ? 16 : 14)}px;`;
export const Title = styled.Text<{ $tv?: boolean }>`color:#fff; font-size:${(p)=>(p.$tv ? 30 : 20)}px; font-weight:bold;`;
export const Grid = styled.View`flex-direction:row; flex-wrap:wrap; justify-content:flex-start;`;
export const Card = styled.TouchableOpacity<{ $focused?: boolean; $tv?: boolean }>`
  width:${(p)=>(p.$tv ? '31.333%' : '48%')};
  margin:${(p)=>(p.$tv ? '0 1% 18px 1%' : '0 1% 14px 1%')};
  height:${(p)=>(p.$tv ? 210 : 170)}px;
  border-radius:14px;
  overflow:hidden;
  background-color:#22361d;
  border-width:3px;
  border-color:${(p)=>(p.$focused ? '#b7f0a8' : 'transparent')};
  transform:${(p)=>(p.$focused ? 'scale(1.02)' : 'scale(1)')};
`;
export const CardImage = styled.ImageBackground`flex:1; justify-content:flex-end; background-color:#22361d;`;
export const Overlay = styled.View<{ $focused?: boolean }>`background-color:${(p)=>(p.$focused ? 'rgba(0,0,0,0.20)' : 'rgba(0,0,0,0.40)')}; padding:12px; min-height:100%; justify-content:flex-end;`;
export const CardText = styled.Text<{ $tv?: boolean }>`color:#fff; font-size:${(p)=>(p.$tv ? 22 : 17)}px; font-weight:800;`;
export const EmptyText = styled.Text<{ $tv?: boolean }>`color:#d7e4d2; text-align:center; margin:20px 0; font-size:${(p)=>(p.$tv ? 18 : 14)}px;`;
