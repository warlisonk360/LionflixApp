import React from 'react';
import { ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import { Container, Header, BackBtn, BackText, Title, Grid, Card, CardImage, Overlay, CardText, EmptyText } from './style';
import type { Collection, RootStackParamList } from '../../types';
import { getCollections, tmdbImage } from '../../services/api';
import { getMovieBackdrop, getMoviePoster } from '../../utils/media';
import { isTVDevice } from '../../utils/tv';
import { useAsync } from '../../hooks/useAsync';
import { useBrokenImages } from '../../hooks/useBrokenImages';
import { useFocusKey } from '../../hooks/useFocusKey';

function Collections(): React.JSX.Element {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const { data, loading, error } = useAsync<Collection[]>(() => getCollections(), []);
  const { isBroken, markBroken } = useBrokenImages();
  const { isFocused, bind } = useFocusKey<string>();
  const items = Array.isArray(data) ? data : [];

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
        {!loading && error ? <EmptyText $tv={isTVDevice}>Não foi possível carregar as coleções.</EmptyText> : null}
        {!loading && !error && !items.length ? <EmptyText $tv={isTVDevice}>Nenhuma coleção encontrada.</EmptyText> : null}
        <Grid>
          {items.map((c, idx) => {
            const movie = c.items?.[0];
            const img = tmdbImage(getMovieBackdrop(movie) || getMoviePoster(movie), 'w500');
            const key = String(c.slug ?? c.id ?? idx);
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
