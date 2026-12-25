import styled from "styled-components/native";

export const ListButton = styled.TouchableOpacity<{ $focused?: boolean; $tv?: boolean }>`
  width: ${(p) => (p.$tv ? 190 : 130)}px;
  margin-right: ${(p) => (p.$tv ? 18 : 10)}px;
  border-radius: ${(p) => (p.$tv ? 16 : 12)}px;
  border-width: 3px;
  border-color: ${(p) => (p.$focused ? '#b7f0a8' : 'transparent')};
  transform: ${(p) => (p.$focused ? 'scale(1.04)' : 'scale(1)')};
`;

export const ListImage = styled.Image<{ $tv?: boolean }>`
  width: ${(p) => (p.$tv ? 184 : 124)}px;
  height: ${(p) => (p.$tv ? 276 : 195)}px;
  border-radius: 12px;
  background-color: #2a3a25;
`;

export const Fallback = styled.View<{ $tv?: boolean }>`
  width: ${(p) => (p.$tv ? 184 : 124)}px;
  height: ${(p) => (p.$tv ? 276 : 195)}px;
  border-radius: 12px;
  background-color: #2a3a25;
  align-items: center;
  justify-content: center;
  padding: 10px;
`;

export const FallbackText = styled.Text`
  color: #d7e4d2;
  font-size: 12px;
  text-align: center;
`;
