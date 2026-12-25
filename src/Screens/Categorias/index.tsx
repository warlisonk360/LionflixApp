import React, { useEffect, useState } from 'react';
import { ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import { Container, Header, BackBtn, BackText, Title, Grid, Card, CardImage, Overlay, CardText, EmptyText } from './style';
import type { RootStackParamList } from '../../types';
import { getMoviesByGenre, getTmdbMovieGenres, tmdbImage } from '../../services/api';
import { isTVDevice } from '../../utils/tv';

type GenreItem = { id: number; name: string; image?: string };

function Categorias(): React.JSX.Element {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const [genres, setGenres] = useState<GenreItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<number, boolean>>({});
  const [focused, setFocused] = useState<number | 'back' | null>(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const list = await getTmdbMovieGenres();
        const enriched = await Promise.all(list.map(async (g) => {
          try {
            const movies = await getMoviesByGenre(g.id);
            const m = (movies || [])[0];
            const img = tmdbImage(m?.Backdrop || m?.backdrop_path || m?.Poster || m?.poster_path, 'w500');
            return { id: g.id, name: g.name, image: img || undefined };
          } catch {
            return { id: g.id, name: g.name };
          }
        }));
        if (mounted) setGenres(enriched);
      } catch {
        if (mounted) setError('Não foi possível carregar as categorias.');
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  return (
    <Container $tv={isTVDevice}>
      <Header $tv={isTVDevice}>
        <BackBtn onPress={() => navigation.goBack()} accessibilityRole="button" accessibilityLabel="Voltar" hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }} onFocus={() => setFocused('back')} onBlur={() => setFocused((f)=>f==='back'?null:f)} $focused={focused==='back'} $tv={isTVDevice}>
          <BackText $tv={isTVDevice}>Voltar</BackText>
        </BackBtn>
        <Title $tv={isTVDevice}>Categorias</Title>
      </Header>
      <ScrollView contentContainerStyle={{ padding: isTVDevice ? 24 : 12, paddingBottom: 24 }}>
        {loading ? <EmptyText $tv={isTVDevice}>Carregando categorias...</EmptyText> : null}
        {!loading && error ? <EmptyText $tv={isTVDevice}>{error}</EmptyText> : null}
        {!loading && !error && !genres.length ? <EmptyText $tv={isTVDevice}>Nenhuma categoria encontrada.</EmptyText> : null}
        <Grid>
          {genres.map((g) => (
            <Card key={g.id} onPress={() => navigation.navigate('MovieForGenres', { genreId: g.id, genreName: g.name })} accessibilityRole="button" accessibilityLabel={`Abrir categoria ${g.name}`} onFocus={() => setFocused(g.id)} onBlur={() => setFocused((f)=>f===g.id?null:f)} $focused={focused===g.id} $tv={isTVDevice}>
              <CardImage
                source={g.image && !brokenImages[g.id] ? { uri: g.image } : undefined}
                resizeMode="cover"
                onError={() => setBrokenImages((p) => ({ ...p, [g.id]: true }))}
              >
                <Overlay $focused={focused===g.id}>
                  <CardText $tv={isTVDevice}>{g.name}</CardText>
                </Overlay>
              </CardImage>
            </Card>
          ))}
        </Grid>
      </ScrollView>
    </Container>
  );
}

export default Categorias;
