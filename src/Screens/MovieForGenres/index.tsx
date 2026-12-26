import React, { useState } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { Movie, Pagination, RootStackParamList } from '../../types';
import { getMoviesByGenre, tmdbImage } from '../../services/api';
import { getMovieId, getMoviePoster, getMovieTitle } from '../../utils/media';
import PosterGrid, { type PosterGridItem } from '../../Components/PosterGrid';
import { useAsync } from '../../hooks/useAsync';

type R = RouteProp<RootStackParamList, 'MovieForGenres'>;
type PageData = { items: Movie[]; pagination?: Pagination };

function MovieForGenres(): React.JSX.Element {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const { genreId, genreName } = useRoute<R>().params;
  const [page, setPage] = useState(1);

  const { data, loading, error } = useAsync<PageData>(
    () => getMoviesByGenre(genreId, page, 20),
    [genreId, page],
  );

  const movies = data?.items || [];
  const totalPages = data?.pagination?.total_pages || 1;

  const items: PosterGridItem[] = movies.flatMap((m) => {
    const id = getMovieId(m);
    if (id == null) {return [];}
    return [{ id, name: getMovieTitle(m), poster: tmdbImage(getMoviePoster(m), 'w500') }];
  });

  return (
    <PosterGrid
      eyebrow="Categoria"
      title={genreName || 'Filmes'}
      items={items}
      loading={loading}
      error={error ? 'Não foi possível carregar os filmes.' : null}
      emptyText="Nenhum filme encontrado nesta categoria."
      onBack={() => navigation.goBack()}
      onPressItem={(item) => navigation.navigate('MovieDetails', { id: item.id })}
      page={page}
      totalPages={totalPages}
      onPrevPage={() => setPage((p) => Math.max(1, p - 1))}
      onNextPage={() => setPage((p) => Math.min(totalPages, p + 1))}
    />
  );
}

export default MovieForGenres;
