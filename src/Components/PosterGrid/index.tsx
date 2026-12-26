import React from 'react';
import { ScrollView } from 'react-native';
import {
  BackBtn,
  BackText,
  CardInfo,
  Container,
  EmptyText,
  Eyebrow,
  Grid,
  Header,
  HeaderTop,
  MovieCard,
  MovieName,
  Pager,
  PagerBtn,
  PagerText,
  Poster,
  PosterFallback,
  PosterWrap,
  Sub,
  Title,
  TitleBlock,
} from './style';
import { isTVDevice } from '../../utils/tv';

export type PosterGridItem = { id: string | number; name: string; poster?: string };

type Props = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  items: PosterGridItem[];
  loading?: boolean;
  error?: string | null;
  emptyText: string;
  onBack: () => void;
  onPressItem: (item: PosterGridItem) => void;
  page?: number;
  totalPages?: number;
  onPrevPage?: () => void;
  onNextPage?: () => void;
};

function PosterGrid({
  eyebrow,
  title,
  subtitle,
  items,
  loading,
  error,
  emptyText,
  onBack,
  onPressItem,
  page,
  totalPages,
  onPrevPage,
  onNextPage,
}: Props): React.JSX.Element {
  const showPager = typeof page === 'number' && typeof totalPages === 'number' && !!onPrevPage && !!onNextPage;

  return (
    <Container $tv={isTVDevice}>
      <Header>
        <HeaderTop>
          <BackBtn onPress={onBack} accessibilityRole="button" accessibilityLabel="Voltar" hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}>
            <BackText>← Voltar</BackText>
          </BackBtn>
          <TitleBlock>
            <Eyebrow>{eyebrow}</Eyebrow>
            <Title numberOfLines={1}>{title}</Title>
          </TitleBlock>
        </HeaderTop>
      </Header>
      <ScrollView contentContainerStyle={{ padding: 14, paddingBottom: 30 }}>
        {subtitle ? <Sub>{subtitle}</Sub> : null}
        {loading ? <EmptyText>Carregando...</EmptyText> : null}
        {!loading && error ? <EmptyText>{error}</EmptyText> : null}
        {!loading && !error && !items.length ? <EmptyText>{emptyText}</EmptyText> : null}
        <Grid>
          {items.map((item) => (
            <MovieCard
              key={String(item.id)}
              activeOpacity={0.85}
              onPress={() => onPressItem(item)}
              accessibilityRole="button"
              accessibilityLabel={`Abrir ${item.name}`}
              $tv={isTVDevice}
            >
              <PosterWrap>
                {item.poster ? <Poster source={{ uri: item.poster }} resizeMode="cover" /> : <PosterFallback><EmptyText>Sem imagem</EmptyText></PosterFallback>}
              </PosterWrap>
              <CardInfo $tv={isTVDevice}>
                <MovieName numberOfLines={2} $tv={isTVDevice}>{item.name}</MovieName>
              </CardInfo>
            </MovieCard>
          ))}
        </Grid>
        {showPager ? (
          <Pager>
            <PagerBtn
              disabled={page <= 1}
              onPress={onPrevPage}
              accessibilityRole="button"
              accessibilityLabel="Página anterior"
              accessibilityState={{ disabled: page <= 1 }}
            >
              <PagerText $disabled={page <= 1}>Anterior</PagerText>
            </PagerBtn>
            <PagerText $muted accessibilityLabel={`Página ${page} de ${totalPages}`}>{page} / {totalPages}</PagerText>
            <PagerBtn
              disabled={page >= (totalPages || 1)}
              onPress={onNextPage}
              accessibilityRole="button"
              accessibilityLabel="Próxima página"
              accessibilityState={{ disabled: page >= (totalPages || 1) }}
            >
              <PagerText $disabled={page >= (totalPages || 1)}>Próxima</PagerText>
            </PagerBtn>
          </Pager>
        ) : null}
      </ScrollView>
    </Container>
  );
}

export default PosterGrid;
