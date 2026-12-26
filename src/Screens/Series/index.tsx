import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { Pagination, RootStackParamList, Serie } from '../../types';
import { getSeriesList, tmdbImage } from '../../services/api';
import { getSerieId, getSeriePoster, getSerieTitle } from '../../utils/media';
import PosterGrid, { type PosterGridItem } from '../../Components/PosterGrid';
import { useAsync } from '../../hooks/useAsync';

type PageData = { items: Serie[]; pagination?: Pagination };

function Series(): React.JSX.Element {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const [page, setPage] = useState(1);

  const { data, loading, error } = useAsync<PageData>(
    () => getSeriesList({ page, page_size: 20 }),
    [page],
  );

  const items: PosterGridItem[] = (data?.items || []).flatMap((s) => {
    const id = getSerieId(s);
    if (id == null) {return [];}
    return [{ id, name: getSerieTitle(s), poster: tmdbImage(getSeriePoster(s), 'w500') }];
  });

  const totalPages = data?.pagination?.total_pages || 1;

  return (
    <PosterGrid
      eyebrow="Catálogo"
      title="Séries"
      items={items}
      loading={loading}
      error={error ? 'Não foi possível carregar as séries.' : null}
      emptyText="Nenhuma série encontrada."
      onBack={() => navigation.goBack()}
      onPressItem={(item) => navigation.navigate('SerieDetails', { id: item.id })}
      page={page}
      totalPages={totalPages}
      onPrevPage={() => setPage((p) => Math.max(1, p - 1))}
      onNextPage={() => setPage((p) => Math.min(totalPages, p + 1))}
    />
  );
}

export default Series;
