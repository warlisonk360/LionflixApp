import React, { useEffect, useState } from 'react';
import { ScrollView } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import { Container, Header, HeaderTop, BackBtn, BackText, TitleBlock, Eyebrow, Title, Sub, Grid, MovieCard, PosterWrap, Poster, PosterFallback, CardInfo, MovieName, EmptyText } from './style';
import type { RootStackParamList } from '../../types';
import { Collection, getCollections, Movie, tmdbImage } from '../../services/api';
import { isTVDevice } from '../../utils/tv';

type R = RouteProp<RootStackParamList, 'CollectionPlayer'>;

function CollectionPlayer(): React.JSX.Element {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const route = useRoute<R>();
  const { id } = route.params;
  const [collection, setCollection] = useState<Collection | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const data = await getCollections();
        const idx = Math.max(0, Number(id) - 1);
        if (mounted) setCollection((data || [])[idx] || null);
      } catch {
        if (mounted) { setCollection(null); setError('Não foi possível carregar a coleção.'); }
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, [id]);

  const movies: Movie[] = collection?.info || [];

  return (
    <Container $tv={isTVDevice}>
      <Header>
        <HeaderTop>
          <BackBtn onPress={() => navigation.goBack()} accessibilityRole="button" accessibilityLabel="Voltar" hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}>
            <BackText>← Voltar</BackText>
          </BackBtn>
          <TitleBlock>
            <Eyebrow>Coleção</Eyebrow>
            <Title numberOfLines={1}>{collection?.title || 'Coleção'}</Title>
          </TitleBlock>
        </HeaderTop>
      </Header>
      <ScrollView contentContainerStyle={{ padding: 14, paddingBottom: 30 }}>
        <Sub>{movies.length ? `${movies.length} títulos na coleção` : ''}</Sub>
        {loading ? <EmptyText>Carregando coleção...</EmptyText> : null}
        {!loading && error ? <EmptyText>{error}</EmptyText> : null}
        {!loading && !error && !movies.length ? <EmptyText>Nenhum item nesta coleção.</EmptyText> : null}
        <Grid>
          {movies.map((m, idx) => {
            const movieId = m.Id_Tmdb ?? m.idTmdb ?? m.id;
            const poster = tmdbImage(m.Poster || m.poster_path, 'w500');
            const name = m.NameMovie || m.Nome || m.title || 'Sem nome';
            if (!movieId) return null;
            return (
              <MovieCard key={`${movieId}-${idx}`} activeOpacity={0.85} onPress={() => navigation.navigate('MovieDetails', { id: movieId })} accessibilityRole="button" accessibilityLabel={`Abrir ${name}`} $tv={isTVDevice}>
                <PosterWrap>
                  {poster ? <Poster source={{ uri: poster }} resizeMode="cover" /> : <PosterFallback><EmptyText>Sem imagem</EmptyText></PosterFallback>}
                </PosterWrap>
                <CardInfo $tv={isTVDevice}>
                  <MovieName numberOfLines={2} $tv={isTVDevice}>{name}</MovieName>
                </CardInfo>
              </MovieCard>
            );
          })}
        </Grid>
      </ScrollView>
    </Container>
  );
}

export default CollectionPlayer;
