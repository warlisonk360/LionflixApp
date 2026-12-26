import styled from 'styled-components/native';

export const ScrollContainer = styled.View<{ $tv?: boolean }>`
  margin-vertical: ${(p) => (p.$tv ? 10 : 20)}px;
`;

export const SectionTitle = styled.Text<{ $tv?: boolean }>`
  color: #fff;
  font-size: ${(p) => (p.$tv ? 28 : 20)}px;
  font-weight: bold;
  margin: ${(p) => (p.$tv ? '0 12px 14px 12px' : '0 12px 10px 12px')};
`;
