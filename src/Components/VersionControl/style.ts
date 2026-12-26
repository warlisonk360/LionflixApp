import styled from 'styled-components/native';

export const Panel = styled.View`
  background-color: #182e14;
  padding: 14px 16px;
  margin: 10px 12px 6px 12px;
  align-items: center;
  border-radius: 14px;
  border-width: 1px;
  border-color: rgba(126, 217, 87, 0.18);
`;

export const PanelText = styled.Text`
  color: #dcebd7;
  text-align: center;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.2px;
`;

export const UpdateButton = styled.TouchableOpacity`
  margin-top: 10px;
  min-height: 42px;
  padding: 10px 16px;
  border-radius: 10px;
  background-color: #8fe06a;
  justify-content: center;
`;

export const UpdateButtonText = styled.Text`
  color: #14260f;
  font-weight: 800;
  text-align: center;
`;
