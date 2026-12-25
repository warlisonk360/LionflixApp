import React, { useState } from 'react';
import { ListImage, ListButton, Fallback, FallbackText } from './style';
import { isTVDevice } from '../../utils/tv';

type Props = {
  onPress: (id: number | string) => void;
  imageSource: string;
  id: number | string;
  label?: string;
};

const ImageButton = ({ onPress, imageSource, id, label }: Props): React.JSX.Element => {
  const [failed, setFailed] = useState(false);
  const [focused, setFocused] = useState(false);
  const name = label?.trim() || 'Item';
  return (
    <ListButton
      onPress={() => onPress(id)}
      activeOpacity={0.85}
      accessibilityRole="button"
      accessibilityLabel={`Abrir ${name}`}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      $focused={focused}
      $tv={isTVDevice}
    >
      {!failed && imageSource ? (
        <ListImage
          source={{ uri: imageSource }}
          resizeMode="cover"
          onError={() => setFailed(true)}
          accessible={false}
          importantForAccessibility="no-hide-descendants"
          $tv={isTVDevice}
        />
      ) : (
        <Fallback accessible={false} importantForAccessibility="no-hide-descendants" $tv={isTVDevice}>
          <FallbackText numberOfLines={3}>{name}</FallbackText>
        </Fallback>
      )}
    </ListButton>
  );
};

export default ImageButton;
