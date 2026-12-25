import React from 'react';
import { ScrollView } from 'react-native';
import { ScrollContainer, SectionTitle } from './style';
import ImageButton from '../ImageButton';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RootStackParamList } from '../../types';
import { Serie, tmdbImage } from '../../services/api';
import { isTVDevice } from '../../utils/tv';

type Props = { list: Serie[]; title?: string };

function ListSerie({ list, title }: Props): React.JSX.Element {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  if (!list?.length) return <></>;

  return (
    <ScrollContainer $tv={isTVDevice}>
      {title ? <SectionTitle $tv={isTVDevice}>{title}</SectionTitle> : null}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: isTVDevice ? 8 : 12, paddingVertical: isTVDevice ? 6 : 0 }}>
        {list.map((ls, idx) => {
          const id = ls.idTmdb ?? ls.id;
          const poster = tmdbImage(ls.foto || ls.poster_path || ls.banner, isTVDevice ? 'w500' : 'w300');
          const name = ls.Nome || ls.name || ls.nome || 'Série';
          if (!id || !poster) return null;
          return (
            <ImageButton
              key={`${id}-${idx}`}
              onPress={() => navigation.navigate('SerieDetails', { id })}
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

export default ListSerie;
