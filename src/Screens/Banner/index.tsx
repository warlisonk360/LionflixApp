import React, { useEffect, useState } from 'react';
import { findNodeHandle } from 'react-native';
import { BannerContainer, BannerImage, Overlay, Title, Button, ButtonText, Meta, Row, PlayHint } from './style';

const FocusButton: any = Button;
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { Movie, RootStackParamList } from '../../types';
import { tmdbImage } from '../../services/api';
import { getMovieBackdrop, getMovieId, getMovieTitle } from '../../utils/media';
import { isTVDevice } from '../../utils/tv';

type Props = {
  movie?: Movie | null;
  loading?: boolean;
  onWatchNode?: (node: number | null) => void;
};

function Banner({ movie, loading, onWatchNode }: Props): React.JSX.Element {
  const [imageFailed, setImageFailed] = useState(false);
  const [focused, setFocused] = useState(false);
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

  const id = getMovieId(movie);
  useEffect(() => { setImageFailed(false); }, [id]);

  const name = movie ? getMovieTitle(movie) : undefined;
  const image = tmdbImage(getMovieBackdrop(movie), isTVDevice ? 'w780' : 'w500');

  return (
    <BannerContainer $tv={isTVDevice}>
      <BannerImage
        source={image && !imageFailed ? { uri: image } : undefined}
        resizeMode="cover"
        onError={() => setImageFailed(true)}
        $tv={isTVDevice}
      >
        <Overlay $tv={isTVDevice}>
          <Meta $tv={isTVDevice}>Destaque</Meta>
          <Title numberOfLines={2} $tv={isTVDevice}>{loading ? 'Carregando destaque...' : (name || 'Sem destaque no momento')}</Title>
          <Row>
            <FocusButton
              ref={(node: any) => { onWatchNode?.(findNodeHandle(node)); }}
              activeOpacity={0.85}
              disabled={!id}
              accessibilityRole="button"
              accessibilityLabel={name ? `Assistir ${name}` : 'Assistir destaque'}
              accessibilityState={{ disabled: !id }}
              onPress={() => { if (id != null) {navigation.navigate('MovieDetails', { id });} }}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              $focused={focused}
              $tv={isTVDevice}
            >
              <ButtonText $tv={isTVDevice}>Assistir</ButtonText>
            </FocusButton>
            {isTVDevice ? <PlayHint>{focused ? 'Pressione OK para abrir' : 'Selecione para ver detalhes'}</PlayHint> : null}
          </Row>
        </Overlay>
      </BannerImage>
    </BannerContainer>
  );
}

export default Banner;
