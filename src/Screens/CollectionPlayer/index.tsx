import React from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { Collection, Movie, RootStackParamList } from '../../types';
import { getCollectionById, tmdbImage } from '../../services/api';
import { getMovieId, getMoviePoster, getMovieTitle } from '../../utils/media';
import PosterGrid, { type PosterGridItem } from '../../Components/PosterGrid';
import { useAsync } from '../../hooks/useAsync';

type R = RouteProp<RootStackParamList, 'CollectionPlayer'>;

function CollectionPlayer(): React.JSX.Element {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const { id } = useRoute<R>().params;
  const { data: collection, loading, error } = useAsync<Collection | null>(() => getCollectionById(id), [id]);

  const movies: Movie[] = collection?.items || [];
  const items: PosterGridItem[] = movies.flatMap((m) => {
    const movieId = getMovieId(m);
    if (movieId == null) {return [];}
    return [{ id: movieId, name: getMovieTitle(m), poster: tmdbImage(getMoviePoster(m), 'w500') }];
  });

  return (
    <PosterGrid
      eyebrow="Coleção"
      title={collection?.name || 'Coleção'}
      subtitle={movies.length ? `${movies.length} títulos na coleção` : undefined}
      items={items}
      loading={loading}
      error={error ? 'Não foi possível carregar a coleção.' : null}
      emptyText="Nenhum item nesta coleção."
      onBack={() => navigation.goBack()}
      onPressItem={(item) => navigation.navigate('MovieDetails', { id: item.id })}
    />
  );
}

export default CollectionPlayer;
