import React, { useEffect, useState } from 'react';
import { ScrollView } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import { Container, Background, DarkOverlay, BannerImage, PosterFallback, Content, Title, Meta, Overview, Button, ButtonText, ButtonGhost, ButtonGhostText, StatusText, Layout, PosterCol, InfoCol } from './style';
import type { RootStackParamList } from '../../types';
import { getMovieByTmdbId, getTmdbMovie, Movie, tmdbImage } from '../../services/api';
import { isTVDevice } from '../../utils/tv';

type R = RouteProp<RootStackParamList, 'MovieDetails'>;

function MovieDetails(): React.JSX.Element {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const route = useRoute<R>();
  const { id } = route.params;
  const [movie, setMovie] = useState<Movie | null>(null);
  const [tmdb, setTmdb] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const [imageFailed, setImageFailed] = useState(false);
  const [bgFailed, setBgFailed] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const [local, remote] = await Promise.allSettled([getMovieByTmdbId(id), getTmdbMovie(id)]);
        if (!mounted) return;
        if (local.status === 'fulfilled') setMovie(local.value);
        if (remote.status === 'fulfilled') setTmdb(remote.value);
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, [id]);

  const name = (tmdb as any)?.title || movie?.NameMovie || movie?.Nome || 'Filme';
  const poster = tmdbImage((tmdb as any)?.poster_path || movie?.Poster, 'w500');
  const backdrop = tmdbImage((tmdb as any)?.backdrop_path || (movie as any)?.Backdrop || (movie as any)?.backdrop_path || (tmdb as any)?.poster_path || movie?.Poster, 'original');
  const overview = (tmdb as any)?.overview || movie?.Descricao || 'Sem sinopse disponível.';
  const rating = (tmdb as any)?.vote_average;
  const hasLink = !!(movie?.Link || (movie as any)?.LinkMovie);

  const posterNode = poster && !imageFailed
    ? <BannerImage source={{ uri: poster }} resizeMode="cover" onError={() => setImageFailed(true)} $tv={isTVDevice} />
    : <PosterFallback $tv={isTVDevice}><StatusText $tv={isTVDevice}>Sem imagem disponível</StatusText></PosterFallback>;

  const contentNode = (
    <Content $tv={isTVDevice}>
      {loading ? <StatusText $tv={isTVDevice}>Carregando informações...</StatusText> : null}
      <Title $tv={isTVDevice}>{name}</Title>
      <Meta $tv={isTVDevice}>{rating ? `Nota TMDB: ${Number(rating).toFixed(1)}` : 'Detalhes do filme'}{hasLink ? ' • Disponível no app' : ''}</Meta>
      <Overview $tv={isTVDevice}>{overview}</Overview>
      <Button
        disabled={!hasLink}
        activeOpacity={0.8}
        accessibilityRole="button"
        accessibilityLabel={hasLink ? `Assistir ${name}` : 'Link indisponível'}
        accessibilityState={{ disabled: !hasLink }}
        onPress={() => navigation.navigate('PlayerMovie', { id, title: name })}
        onFocus={() => setFocused('play')}
        onBlur={() => setFocused((f)=>f==='play'?null:f)}
        $focused={focused==='play'}
        $tv={isTVDevice}
      >
        <ButtonText $tv={isTVDevice}>{hasLink ? 'Assistir' : 'Link indisponível'}</ButtonText>
      </Button>
      <ButtonGhost onPress={() => navigation.goBack()} accessibilityRole="button" accessibilityLabel="Voltar" onFocus={() => setFocused('back')} onBlur={() => setFocused((f)=>f==='back'?null:f)} $focused={focused==='back'} $tv={isTVDevice}>
        <ButtonGhostText $tv={isTVDevice}>Voltar</ButtonGhostText>
      </ButtonGhost>
    </Content>
  );

  return (
    <Container $tv={isTVDevice}>
      <Background source={backdrop && !bgFailed ? { uri: backdrop } : undefined} resizeMode="cover" onError={() => setBgFailed(true)}>
        <DarkOverlay $tv={isTVDevice}>
          <ScrollView contentContainerStyle={{ paddingBottom: 30, flexGrow: 1 }}>
            {isTVDevice ? (
              <Layout>
                <PosterCol>{posterNode}</PosterCol>
                <InfoCol>{contentNode}</InfoCol>
              </Layout>
            ) : (
              contentNode
            )}
          </ScrollView>
        </DarkOverlay>
      </Background>
    </Container>
  );
}

export default MovieDetails;
