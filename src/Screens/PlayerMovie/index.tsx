import React from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { Movie, RootStackParamList } from '../../types';
import { getMovieById } from '../../services/api';
import { getMovieLink } from '../../utils/media';
import PlayerLayout from '../../Components/PlayerLayout';
import { useAsync } from '../../hooks/useAsync';

type R = RouteProp<RootStackParamList, 'PlayerMovie'>;

function PlayerMovie(): React.JSX.Element {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const { id, title } = useRoute<R>().params;
  const { data: movie, loading, error } = useAsync<Movie | null>(() => getMovieById(id), [id]);
  const link = getMovieLink(movie) || null;

  return (
    <PlayerLayout
      title={title || 'Filme'}
      link={link}
      loading={loading}
      loadingMessage="Buscando link do filme..."
      unavailableMessage="Nenhum link disponível para este filme."
      loadError={error ? 'Não foi possível carregar o link.' : null}
      onBack={() => navigation.goBack()}
    />
  );
}

export default PlayerMovie;
