import React, { useEffect, useState } from 'react';
import { ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import { Container, Header, BackBtn, BackText, Title, Grid, Card, CardImage, Overlay, CardText, EmptyText } from './style';
import type { Genre, RootStackParamList } from '../../types';
import { getMovieGenres, getMoviesByGenre, tmdbImage } from '../../services/api';
import { getMovieBackdrop, getMovieId, getMoviePoster } from '../../utils/media';
import { isTVDevice } from '../../utils/tv';
import { useBrokenImages } from '../../hooks/useBrokenImages';
import { useFocusKey } from '../../hooks/useFocusKey';

type GenreItem = { id: number; name: string; image?: string };

const mapWithLimit = async <T, R>(items: T[], limit: number, fn: (item: T) => Promise<R>): Promise<R[]> => {
  const out: R[] = new Array(items.length);
  let i = 0;
  const workers = Array.from({ length: Math.max(1, Math.min(limit, items.length)) }, async () => {
    while (i < items.length) {
      const idx = i++;
      out[idx] = await fn(items[idx]);
    }
  });
  await Promise.all(workers);
  return out;
};

function Categorias(): React.JSX.Element {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const { isBroken, markBroken } = useBrokenImages();
  const { isFocused, bind } = useFocusKey<string | number>();
  const [genres, setGenres] = useState<GenreItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const list = await getMovieGenres();
        if (!mounted) {return;}
        const base = list.map((g: Genre) => ({ id: g.id, name: g.name }));
        setGenres(base);
        setLoading(false);

        const usedMovieIds = new Set<string>();
        const usedImages = new Set<string>();

        // Embaralha a ordem de preenchimento para variar entre aberturas.
        const shuffled = [...base].sort(() => Math.random() - 0.5);

        void mapWithLimit(shuffled, 4, async (g) => {
          try {
            const randomPage = 1 + Math.floor(Math.random() * 5);
            const [r1, r2] = await Promise.allSettled([
              getMoviesByGenre(g.id, randomPage, 20),
              getMoviesByGenre(g.id, 1, 20),
            ]);
            const items = [
              ...(r1.status === 'fulfilled' ? r1.value.items || [] : []),
              ...(r2.status === 'fulfilled' ? r2.value.items || [] : []),
            ];

            const candidates = items
              .map((m) => {
                const movieId = getMovieId(m);
                const img = tmdbImage(getMovieBackdrop(m) || getMoviePoster(m), 'w300');
                return { movieKey: movieId != null ? String(movieId) : undefined, img };
              })
              .filter((c): c is { movieKey: string | undefined; img: string } => !!c.img);

            // evita repetir filme/imagem entre categorias; se não der, usa qualquer candidato
            const pick =
              candidates.find((c) => (!c.movieKey || !usedMovieIds.has(c.movieKey)) && !usedImages.has(c.img))
              || candidates[Math.floor(Math.random() * Math.max(1, candidates.length))];

            if (mounted && pick?.img) {
              if (pick.movieKey) {usedMovieIds.add(pick.movieKey);}
              usedImages.add(pick.img);
              setGenres((prev) => prev.map((it) => (it.id === g.id ? { ...it, image: pick.img } : it)));
            }
          } catch {
            // mantém card sem imagem
          }
        });
      } catch {
        if (mounted) { setError('Erro'); setLoading(false); }
      }
    })();
    return () => { mounted = false; };
  }, []);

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
