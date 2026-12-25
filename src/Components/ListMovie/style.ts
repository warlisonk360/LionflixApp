import styled from "styled-components/native";

export const ScrollContainer = styled.View<{ $tv?: boolean }>`
  margin-bottom: ${(p) => (p.$tv ? 28 : 20)}px;
  padding-horizontal: ${(p) => (p.$tv ? 18 : 10)}px;
`;

export const SectionTitle = styled.Text<{ $tv?: boolean }>`
  color: #fff;
  font-size: ${(p) => (p.$tv ? 28 : 18)}px;
  font-weight: bold;
  margin-bottom: ${(p) => (p.$tv ? 14 : 10)}px;
  margin-left: ${(p) => (p.$tv ? 8 : 2)}px;
`;
