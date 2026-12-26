import React, { useEffect, useState } from 'react';
import { ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import { Container, Header, BackBtn, BackText, Title, Grid, Card, CardImage, Overlay, CardText, EmptyText } from './style';
import type { Collection, Movie, RootStackParamList } from '../../types';
import { getCollectionById, getCollections, tmdbImage } from '../../services/api';
import { getMovieBackdrop, getMovieId, getMoviePoster } from '../../utils/media';
import { isTVDevice } from '../../utils/tv';
import { useBrokenImages } from '../../hooks/useBrokenImages';
import { useFocusKey } from '../../hooks/useFocusKey';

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

function Collections(): React.JSX.Element {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const [items, setItems] = useState<Collection[]>([]);
  const [covers, setCovers] = useState<Record<string, string | undefined>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { isBroken, markBroken } = useBrokenImages();
  const { isFocused, bind } = useFocusKey<string>();

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const data = await getCollections();
        if (!mounted) {return;}
        const list = Array.isArray(data) ? data : [];
        setItems(list);
        setError(null);
        setLoading(false);

        const usedMovieIds = new Set<string>();
        const usedImages = new Set<string>();
        const coverSize = isTVDevice ? 'w500' : 'w300';
        const shuffled = [...list].map((c, idx) => ({ c, idx })).sort(() => Math.random() - 0.5);

        void mapWithLimit(shuffled, 4, async ({ c, idx }) => {
          const key = String(c.slug ?? c.id ?? idx);
          try {
            let movies: Movie[] = Array.isArray(c.items) ? c.items : [];
            if (!movies.length) {
              const detail = await getCollectionById(c.slug ?? c.id ?? idx + 1);
              movies = Array.isArray(detail?.items) ? detail!.items! : [];
            }
            if (!movies.length) {return;}

            const candidates = movies
              .map((m) => {
                const movieId = getMovieId(m);
                const img = tmdbImage(getMovieBackdrop(m) || getMoviePoster(m), coverSize);
                return { movieKey: movieId != null ? String(movieId) : undefined, img };
              })
              .filter((x): x is { movieKey: string | undefined; img: string } => !!x.img);

            if (!candidates.length) {return;}

            const unused = candidates.filter((x) => (!x.movieKey || !usedMovieIds.has(x.movieKey)) && !usedImages.has(x.img));
            const pick = (unused.length ? unused : candidates)[Math.floor(Math.random() * (unused.length ? unused.length : candidates.length))];

            if (!mounted || !pick?.img) {return;}
            if (pick.movieKey) {usedMovieIds.add(pick.movieKey);}
            usedImages.add(pick.img);
            setCovers((prev) => ({ ...prev, [key]: pick.img }));
          } catch {
            // mantém sem capa
          }
        });
      } catch {
        if (mounted) { setItems([]); setError('Não foi possível carregar as coleções.'); setLoading(false); }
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
        <Title $tv={isTVDevice}>Coleções</Title>
      </Header>
      <ScrollView contentContainerStyle={{ padding: isTVDevice ? 24 : 12, paddingBottom: 24 }}>
        {loading ? <EmptyText $tv={isTVDevice}>Carregando coleções...</EmptyText> : null}
        {!loading && error ? <EmptyText $tv={isTVDevice}>{error}</EmptyText> : null}
        {!loading && !error && !items.length ? <EmptyText $tv={isTVDevice}>Nenhuma coleção encontrada.</EmptyText> : null}
        <Grid>
          {items.map((c, idx) => {
            const key = String(c.slug ?? c.id ?? idx);
            const movie = c.items?.[0];
            const img = covers[key] || tmdbImage(getMovieBackdrop(movie) || getMoviePoster(movie), isTVDevice ? 'w500' : 'w300');
            const name = c.name || `Coleção ${idx + 1}`;
            return (
              <Card
                key={key}
                onPress={() => navigation.navigate('CollectionPlayer', { id: c.slug ?? c.id ?? idx + 1 })}
                accessibilityRole="button"
                accessibilityLabel={`Abrir coleção ${name}`}
                {...bind(key)}
                $focused={isFocused(key)}
                $tv={isTVDevice}
              >
                <CardImage
                  source={img && !isBroken(key) ? { uri: img } : undefined}
                  resizeMode="cover"
                  onError={() => markBroken(key)}
                >
                  <Overlay $focused={isFocused(key)}>
                    <CardText numberOfLines={2} $tv={isTVDevice}>{name}</CardText>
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

export default Collections;
