import React from 'react';
import { ScrollView } from 'react-native';
import { ScrollContainer, SectionTitle } from './style';
import ImageButton from '../ImageButton';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RootStackParamList } from '../../types';
import { tmdbImage } from '../../services/api';
import type { Movie, Serie } from '../../types';
import { getMovieId, getMoviePoster, getMovieTitle, getSerieId, getSeriePoster, getSerieTitle } from '../../utils/media';
import { isTVDevice } from '../../utils/tv';

type MovieProps = { kind: 'movie'; list: Movie[]; title?: string };
type SerieProps = { kind: 'serie'; list: Serie[]; title?: string };
type Props = MovieProps | SerieProps;

function MediaList(props: Props): React.JSX.Element {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  if (!props.list?.length) {return <></>;}

  return (
    <ScrollContainer $tv={isTVDevice}>
      {props.title ? <SectionTitle $tv={isTVDevice}>{props.title}</SectionTitle> : null}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: isTVDevice ? 8 : 12, paddingVertical: isTVDevice ? 6 : 0 }}
      >
        {props.list.map((item, idx) => {
          const isMovie = props.kind === 'movie';
          const movie = item as Movie;
          const serie = item as Serie;
          const id = isMovie ? getMovieId(movie) : getSerieId(serie);
          const poster = tmdbImage((isMovie ? getMoviePoster(movie) : getSeriePoster(serie)) ?? undefined, isTVDevice ? 'w500' : 'w300');
          const label = isMovie ? getMovieTitle(movie) : getSerieTitle(serie);
          if (!id || !poster) {return null;}
          return (
            <ImageButton
              key={`${props.kind}-${String(id)}-${idx}`}
              onPress={() =>
                isMovie
                  ? navigation.navigate('MovieDetails', { id })
                  : navigation.navigate('SerieDetails', { id })
              }
              imageSource={poster}
              id={id}
              label={label}
            />
          );
        })}
      </ScrollView>
    </ScrollContainer>
  );
}

export default MediaList;
