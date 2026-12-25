import React, { useEffect, useState } from 'react';
import { ScrollView } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import { Container, Header, HeaderTop, BackBtn, BackText, TitleBlock, Eyebrow, Title, Grid, MovieCard, PosterWrap, Poster, PosterFallback, CardInfo, MovieName, Pager, PagerBtn, PagerText, EmptyText } from './style';
import type { RootStackParamList } from '../../types';
import { getMoviesForGenrePage, Movie, tmdbImage } from '../../services/api';
import { isTVDevice } from '../../utils/tv';

type R = RouteProp<RootStackParamList, 'MovieForGenres'>;

function MovieForGenres(): React.JSX.Element {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const route = useRoute<R>();
  const { genreId, genreName } = route.params;
  const [movies, setMovies] = useState<Movie[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError(null);
    (async () => {
      try {
        const data = await getMoviesForGenrePage(genreId, page);
        if (!mounted) return;
        setMovies(data.items || []);
        setTotalPages(data.totalPages || 1);
      } catch {
        if (mounted) { setMovies([]); setError('Não foi possível carregar os filmes.'); }
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, [genreId, page]);

  return (
    <Container $tv={isTVDevice}>
      <Header>
        <HeaderTop>
          <BackBtn onPress={() => navigation.goBack()} accessibilityRole="button" accessibilityLabel="Voltar" hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}>
            <BackText>← Voltar</BackText>
          </BackBtn>
          <TitleBlock>
            <Eyebrow>Categoria</Eyebrow>
            <Title numberOfLines={1}>{genreName || 'Filmes'}</Title>
          </TitleBlock>
        </HeaderTop>
      </Header>
      <ScrollView contentContainerStyle={{ padding: 14, paddingBottom: 30 }}>
        {loading ? <EmptyText>Carregando filmes...</EmptyText> : null}
        {!loading && error ? <EmptyText>{error}</EmptyText> : null}
        {!loading && !error && !movies.length ? <EmptyText>Nenhum filme encontrado nesta categoria.</EmptyText> : null}
        <Grid>
          {movies.map((m, idx) => {
            const id = m.Id_Tmdb ?? m.idTmdb ?? m.id;
            const poster = tmdbImage(m.Poster || m.poster_path, 'w500');
            const name = m.NameMovie || m.Nome || m.title || 'Sem nome';
            if (!id) return null;
            return (
              <MovieCard key={`${id}-${idx}`} activeOpacity={0.85} onPress={() => navigation.navigate('MovieDetails', { id })} accessibilityRole="button" accessibilityLabel={`Abrir ${name}`} $tv={isTVDevice}>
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
        <Pager>
          <PagerBtn disabled={page <= 1} onPress={() => setPage(p => Math.max(1, p - 1))} accessibilityRole="button" accessibilityLabel="Página anterior" accessibilityState={{ disabled: page <= 1 }}>
            <PagerText $disabled={page <= 1}>Anterior</PagerText>
          </PagerBtn>
          <PagerText $muted accessibilityLabel={`Página ${page} de ${totalPages}`}>{page} / {totalPages}</PagerText>
          <PagerBtn disabled={page >= totalPages} onPress={() => setPage(p => Math.min(totalPages, p + 1))} accessibilityRole="button" accessibilityLabel="Próxima página" accessibilityState={{ disabled: page >= totalPages }}>
            <PagerText $disabled={page >= totalPages}>Próxima</PagerText>
          </PagerBtn>
        </Pager>
      </ScrollView>
    </Container>
  );
}

export default MovieForGenres;
