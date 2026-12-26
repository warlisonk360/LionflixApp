import React, { useEffect, useMemo, useState } from 'react';
import { ScrollView } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import { Container, Header, BackBtn, BackText, Title, Sub, SeasonChip, SeasonChipText, EpCard, EpTitle, EpMeta, EmptyText } from './style';
import type { Episode, RootStackParamList, Serie } from '../../types';
import { getSeriesById, getSeriesEpisodes } from '../../services/api';
import { episodeNumber, episodeSeason, episodeTitle, getSerieTitle } from '../../utils/media';
import { isTVDevice } from '../../utils/tv';
import { useAsync } from '../../hooks/useAsync';

type R = RouteProp<RootStackParamList, 'MyEps'>;

function MyEps(): React.JSX.Element {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const { id } = useRoute<R>().params;
  const [season, setSeason] = useState<number>(1);
  const [focused, setFocused] = useState<string | null>(null);

  const { data, loading, error } = useAsync<{ serie: Serie | null; episodes: Episode[] }>(
    async () => {
      const [serieRes, epsRes] = await Promise.allSettled([getSeriesById(id), getSeriesEpisodes(id)]);
      return {
        serie: serieRes.status === 'fulfilled' ? serieRes.value : null,
        episodes: epsRes.status === 'fulfilled' && Array.isArray(epsRes.value) ? epsRes.value : [],
      };
    },
    [id],
  );

  const name = getSerieTitle(data?.serie);
  const episodes = useMemo(() => data?.episodes ?? [], [data]);

  const seasons = useMemo(() => {
    const arr = Array.from(new Set(episodes.map((e) => episodeSeason(e)).filter((n) => Number.isFinite(n)))).sort((a, b) => a - b);
    return arr.length ? arr : [1];
  }, [episodes]);

  useEffect(() => {
    if (seasons.length && !seasons.includes(season)) { setSeason(seasons[0]); }
  }, [seasons, season]);

  const filtered = useMemo(() => {
    return episodes
      .filter((e) => episodeSeason(e) === season)
      .sort((a, b) => episodeNumber(a) - episodeNumber(b));
  }, [episodes, season]);

  return (
    <Container $tv={isTVDevice}>
      <Header $tv={isTVDevice}>
        <BackBtn
          onPress={() => navigation.goBack()}
          accessibilityRole="button"
          accessibilityLabel="Voltar"
          hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
          onFocus={() => setFocused('back')}
          onBlur={() => setFocused((f) => (f === 'back' ? null : f))}
          $focused={focused === 'back'}
          $tv={isTVDevice}
        >
          <BackText $tv={isTVDevice}>Voltar</BackText>
        </BackBtn>
        <Title numberOfLines={1} $tv={isTVDevice}>{name}</Title>
      </Header>
      <Sub $tv={isTVDevice}>Escolha uma temporada e episódio</Sub>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: isTVDevice ? 24 : 12, paddingVertical: 4 }}>
        {seasons.map((s) => (
          <SeasonChip
            key={s}
            $active={s === season}
            $tv={isTVDevice}
            onPress={() => setSeason(s)}
            accessibilityRole="button"
            accessibilityLabel={`Temporada ${s}`}
            accessibilityState={{ selected: s === season }}
            onFocus={() => setFocused(`s-${s}`)}
            onBlur={() => setFocused((f) => (f === `s-${s}` ? null : f))}
            $focused={focused === `s-${s}`}
            style={{ marginRight: 8 }}
          >
            <SeasonChipText $active={s === season} $tv={isTVDevice}>T{s}</SeasonChipText>
          </SeasonChip>
        ))}
      </ScrollView>
      <ScrollView contentContainerStyle={{ padding: isTVDevice ? 24 : 12, paddingBottom: 30 }}>
        {loading ? <EmptyText $tv={isTVDevice}>Carregando episódios...</EmptyText> : null}
        {!loading && error ? <EmptyText $tv={isTVDevice}>Não foi possível carregar os episódios.</EmptyText> : null}
        {!loading && !error && !filtered.length ? <EmptyText $tv={isTVDevice}>Nenhum episódio encontrado para a temporada {season}.</EmptyText> : null}
        {filtered.map((ep, idx) => {
          const epNum = episodeNumber(ep);
          const epName = episodeTitle(ep);
          const key = `ep-${epNum}-${idx}`;
          return (
            <EpCard
              key={`${season}-${epNum}-${idx}`}
              onPress={() => navigation.navigate('SeriePlayer', { id, temp: season, epid: epNum, title: name, seasonLabel: `Temporada ${season}` })}
              accessibilityRole="button"
              accessibilityLabel={`Abrir ${epName}, temporada ${season}`}
              onFocus={() => setFocused(key)}
              onBlur={() => setFocused((f) => (f === key ? null : f))}
              $focused={focused === key}
              $tv={isTVDevice}
            >
              <EpTitle $tv={isTVDevice}>{epName}</EpTitle>
              <EpMeta $tv={isTVDevice}>Temporada {season} • Episódio {epNum}</EpMeta>
            </EpCard>
          );
        })}
      </ScrollView>
    </Container>
  );
}

export default MyEps;
