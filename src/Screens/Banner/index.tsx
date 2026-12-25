import React, { useEffect, useState } from 'react';
import { BannerContainer, BannerImage, Overlay, Title, Button, ButtonText, Meta, Row, PlayHint } from "./style";
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RootStackParamList } from '../../types';
import { getRandomMovies, Movie, tmdbImage } from '../../services/api';
import { isTVDevice } from '../../utils/tv';

function Banner(): React.JSX.Element  {
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const [imageFailed, setImageFailed] = useState(false);
  const [focused, setFocused] = useState(false);
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

  useEffect(() => {
    let mounted = true;
    const fetchMovie = async () => {
      try {
        const data = await getRandomMovies();
        const movies = Array.isArray(data) ? data : [];
        if (!mounted) return;
        if (!movies.length) { setMovie(null); return; }
        setMovie(movies[Math.floor(Math.random() * movies.length)] ?? null);
      } catch {
        if (mounted) setMovie(null);
      } finally {
        if (mounted) setLoading(false);
      }
    };
    fetchMovie();
    return () => { mounted = false; };
  }, []);

  useEffect(() => { setImageFailed(false); }, [movie?.Id_Tmdb, movie?.idTmdb, movie?.id]);

  const name = movie?.NameMovie || movie?.Nome || movie?.title;
  const image = tmdbImage(movie?.Backdrop || movie?.backdrop_path, 'original');
  const id = movie?.Id_Tmdb ?? movie?.idTmdb ?? movie?.id;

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
            <Button
              activeOpacity={0.85}
              disabled={!id}
              accessibilityRole="button"
              accessibilityLabel={name ? `Assistir ${name}` : 'Assistir destaque'}
              accessibilityState={{ disabled: !id }}
              onPress={() => { if (id != null) navigation.navigate('MovieDetails', { id }); }}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              $focused={focused}
              $tv={isTVDevice}
            >
              <ButtonText $tv={isTVDevice}>Assistir</ButtonText>
            </Button>
            {isTVDevice ? <PlayHint>{focused ? 'Pressione OK para abrir' : 'Selecione para ver detalhes'}</PlayHint> : null}
          </Row>
        </Overlay>
      </BannerImage>
    </BannerContainer>
  );
}

export default Banner;
