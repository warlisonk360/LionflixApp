import React from 'react';
import { ScrollView } from 'react-native';
import { ScrollContainer, SectionTitle } from './style';
import ImageButton from '../ImageButton';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RootStackParamList } from '../../types';
import { Movie, tmdbImage } from '../../services/api';
import { isTVDevice } from '../../utils/tv';

type Props = { list: Movie[]; title?: string };

function ListMovie({ list, title }: Props): React.JSX.Element {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  if (!list?.length) return <></>;

  return (
    <ScrollContainer $tv={isTVDevice}>
      {title ? <SectionTitle $tv={isTVDevice}>{title}</SectionTitle> : null}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: isTVDevice ? 8 : 12, paddingVertical: isTVDevice ? 6 : 0 }}>
        {list.map((ls, idx) => {
          const id = ls.Id_Tmdb ?? ls.idTmdb ?? ls.id;
          const poster = tmdbImage(ls.Poster || ls.poster_path || ls.foto, isTVDevice ? 'w500' : 'w300');
          const name = ls.NameMovie || ls.Nome || ls.title || 'Filme';
          if (!id || !poster) return null;
          return (
            <ImageButton
              key={`${id}-${idx}`}
              onPress={() => navigation.navigate('MovieDetails', { id })}
              imageSource={poster}
              id={id}
              label={name}
            />
          );
        })}
      </ScrollView>
    </ScrollContainer>
  );
}

export default ListMovie;
