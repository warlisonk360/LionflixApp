import React from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { Movie, RootStackParamList } from '../../types';
import { getMovieById, tmdbImage } from '../../services/api';
import { getMovieBackdrop, getMovieLink, getMovieOverview, getMoviePoster, getMovieRating, getMovieTitle } from '../../utils/media';
import DetailsLayout from '../../Components/DetailsLayout';
import { isTVDevice } from '../../utils/tv';
import { useAsync } from '../../hooks/useAsync';

type R = RouteProp<RootStackParamList, 'MovieDetails'>;

function MovieDetails(): React.JSX.Element {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const { id } = useRoute<R>().params;
  const { data: movie, loading } = useAsync<Movie | null>(() => getMovieById(id), [id]);

  const name = getMovieTitle(movie);
  const poster = tmdbImage(getMoviePoster(movie), 'w500');
  const backdrop = tmdbImage(getMovieBackdrop(movie), isTVDevice ? 'w780' : 'w500');
  const overview = getMovieOverview(movie);
  const rating = getMovieRating(movie);
  const hasLink = !!getMovieLink(movie);

  return (
    <DetailsLayout
      title={name}
      meta={`${typeof rating === 'number' ? `Nota TMDB: ${rating.toFixed(1)}` : 'Detalhes do filme'}${hasLink ? ' • Disponível no app' : ''}`}
      overview={overview}
      poster={poster}
      backdrop={backdrop}
      loading={loading}
      actionLabel={hasLink ? 'Assistir' : 'Link indisponível'}
      actionDisabled={!hasLink}
      onAction={() => navigation.navigate('PlayerMovie', { id, title: name })}
      onBack={() => navigation.goBack()}
    />
  );
}

export default MovieDetails;
