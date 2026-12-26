import React from 'react';
import { ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import { Container, Header, BackBtn, BackText, Title, Grid, Card, CardImage, Overlay, CardText, EmptyText } from './style';
import type { Genre, RootStackParamList } from '../../types';
import { getMovieGenres, getMoviesByGenre, tmdbImage } from '../../services/api';
import { getMovieBackdrop, getMoviePoster } from '../../utils/media';
import { isTVDevice } from '../../utils/tv';
import { useAsync } from '../../hooks/useAsync';
import { useBrokenImages } from '../../hooks/useBrokenImages';
import { useFocusKey } from '../../hooks/useFocusKey';

type GenreItem = { id: number; name: string; image?: string };

function Categorias(): React.JSX.Element {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const { isBroken, markBroken } = useBrokenImages();
  const { isFocused, bind } = useFocusKey<string | number>();

  const { data, loading, error } = useAsync<GenreItem[]>(async () => {
    const list = await getMovieGenres();
    return Promise.all(list.map(async (g: Genre) => {
      try {
        const movies = await getMoviesByGenre(g.id, 1, 1);
        const m = movies.items?.[0];
        const img = tmdbImage(getMovieBackdrop(m) || getMoviePoster(m), 'w500');
        return { id: g.id, name: g.name, image: img || undefined };
      } catch {
        return { id: g.id, name: g.name };
      }
    }));
  }, []);
  const genres = data ?? [];

  return (
    <Container $tv={isTVDevice}>
      <Header $tv={isTVDevice}>
        <BackBtn onPress={() => navigation.goBack()} accessibilityRole="button" accessibilityLabel="Voltar" hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }} {...bind('back')} $focused={isFocused('back')} $tv={isTVDevice}>
          <BackText $tv={isTVDevice}>Voltar</BackText>
        </BackBtn>
        <Title $tv={isTVDevice}>Categorias</Title>
      </Header>
      <ScrollView contentContainerStyle={{ padding: isTVDevice ? 24 : 12, paddingBottom: 24 }}>
        {loading ? <EmptyText $tv={isTVDevice}>Carregando categorias...</EmptyText> : null}
        {!loading && error ? <EmptyText $tv={isTVDevice}>Não foi possível carregar as categorias.</EmptyText> : null}
        {!loading && !error && !genres.length ? <EmptyText $tv={isTVDevice}>Nenhuma categoria encontrada.</EmptyText> : null}
        <Grid>
          {genres.map((g) => {
            const k = String(g.id);
            return (
            <Card key={g.id} onPress={() => navigation.navigate('MovieForGenres', { genreId: g.id, genreName: g.name })} accessibilityRole="button" accessibilityLabel={`Abrir categoria ${g.name}`} {...bind(g.id)} $focused={isFocused(g.id)} $tv={isTVDevice}>
              <CardImage
                source={g.image && !isBroken(k) ? { uri: g.image } : undefined}
                resizeMode="cover"
                onError={() => markBroken(k)}
              >
                <Overlay $focused={isFocused(g.id)}>
                  <CardText $tv={isTVDevice}>{g.name}</CardText>
                </Overlay>
              </CardImage>
            </Card>
            );
          })}
        </Grid>
      </ScrollView>
    </Container>
  );
}

export default Categorias;
