import React from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RootStackParamList, Serie } from '../../types';
import { getSeriesById, tmdbImage } from '../../services/api';
import { getSerieBackdrop, getSerieOverview, getSeriePoster, getSerieRating, getSerieSeasonsCount, getSerieTitle } from '../../utils/media';
import DetailsLayout from '../../Components/DetailsLayout';
import { isTVDevice } from '../../utils/tv';
import { useAsync } from '../../hooks/useAsync';

type R = RouteProp<RootStackParamList, 'SerieDetails'>;

function SerieDetails(): React.JSX.Element {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const { id } = useRoute<R>().params;
  const { data: serie, loading } = useAsync<Serie | null>(() => getSeriesById(id), [id]);

  const name = getSerieTitle(serie);
  const poster = tmdbImage(getSeriePoster(serie), 'w500');
  const backdrop = tmdbImage(getSerieBackdrop(serie), isTVDevice ? 'w780' : 'w500');
  const overview = getSerieOverview(serie);
  const seasons = getSerieSeasonsCount(serie);
  const rating = getSerieRating(serie);

  return (
    <DetailsLayout
      title={name}
      meta={`${seasons ? `${seasons} temporada(s)` : 'Série'}${typeof rating === 'number' ? ` • Nota TMDB: ${rating.toFixed(1)}` : ''}`}
      overview={overview}
      poster={poster}
      backdrop={backdrop}
      loading={loading}
      actionLabel="Ver episódios"
      onAction={() => navigation.navigate('MyEps', { id })}
      onBack={() => navigation.goBack()}
    />
  );
}

export default SerieDetails;
