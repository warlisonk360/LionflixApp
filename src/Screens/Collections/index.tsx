import React, { useEffect, useState } from 'react';
import { ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import { Container, Header, BackBtn, BackText, Title, Grid, Card, CardImage, Overlay, CardText, EmptyText } from './style';
import type { RootStackParamList } from '../../types';
import { Collection, getCollections, tmdbImage } from '../../services/api';

function Collections(): React.JSX.Element {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const [items, setItems] = useState<Collection[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<number, boolean>>({});

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const data = await getCollections();
        if (mounted) setItems(Array.isArray(data) ? data : []);
      } catch {
        if (mounted) { setItems([]); setError('Não foi possível carregar as coleções.'); }
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  return (
    <Container>
      <Header>
        <BackBtn onPress={() => navigation.goBack()} accessibilityRole="button" accessibilityLabel="Voltar" hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}>
          <BackText>Voltar</BackText>
        </BackBtn>
        <Title>Coleções</Title>
      </Header>
      <ScrollView contentContainerStyle={{ padding: 12, paddingBottom: 24 }}>
        {loading ? <EmptyText>Carregando coleções...</EmptyText> : null}
        {!loading && error ? <EmptyText>{error}</EmptyText> : null}
        {!loading && !error && !items.length ? <EmptyText>Nenhuma coleção encontrada.</EmptyText> : null}
        <Grid>
          {items.map((c, idx) => {
            const movie = c.info?.[0];
            const img = tmdbImage(movie?.Backdrop || movie?.backdrop_path || movie?.Poster, 'w500');
            return (
              <Card key={`${c.title}-${idx}`} onPress={() => navigation.navigate('CollectionPlayer', { id: idx + 1 })} accessibilityRole="button" accessibilityLabel={`Abrir coleção ${c.title || `Coleção ${idx + 1}`}`}>
                <CardImage
                  source={img && !brokenImages[idx] ? { uri: img } : undefined}
                  resizeMode="cover"
                  onError={() => setBrokenImages((p) => ({ ...p, [idx]: true }))}
                >
                  <Overlay>
                    <CardText numberOfLines={2}>{c.title || `Coleção ${idx + 1}`}</CardText>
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
