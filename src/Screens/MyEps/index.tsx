import React, { useEffect, useMemo, useState } from 'react';
import { ScrollView } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import { Container, Header, BackBtn, BackText, Title, Sub, SeasonChip, SeasonChipText, EpCard, EpTitle, EpMeta, EmptyText } from './style';
import type { RootStackParamList } from '../../types';
import { Episode, getSeriesById, getSeriesEpisodes } from '../../services/api';

type R = RouteProp<RootStackParamList, 'MyEps'>;

const seasonValue = (raw: any) => {
  const v = String(raw ?? '1').trim();
  const m = v.match(/(\d+)/);
  return m ? String(Number(m[1])) : v || '1';
};

const epNumber = (ep: any, idx: number) => {
  const raw = ep?.ep_numero ?? ep?.episode ?? ep?.Ep ?? idx + 1;
  const n = Number(String(raw).match(/(\d+)/)?.[1] ?? idx + 1);
  return Number.isFinite(n) && n > 0 ? n : idx + 1;
};

const epTitle = (ep: any, n: number) => ep?.ep_titulo || ep?.Nome_Ep || ep?.name || ep?.title || `Episódio ${n}`;

function MyEps(): React.JSX.Element {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const route = useRoute<R>();
  const { id } = route.params;
  const [name, setName] = useState('Série');
  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [season, setSeason] = useState('1');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [serieSeasons, setSerieSeasons] = useState<string[]>([]);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const [serieRes, epsRes] = await Promise.allSettled([getSeriesById(id), getSeriesEpisodes(id)]);
        if (!mounted) return;
        if (serieRes.status === 'fulfilled') {
          const serie: any = serieRes.value;
          setName(serie?.Nome || serie?.name || 'Série');
          const total = Number(serie?.Total_Temporadas || serie?.number_of_seasons || 0);
          if (total > 0) setSerieSeasons(Array.from({ length: total }, (_, i) => String(i + 1)));
        }
        if (epsRes.status === 'fulfilled') {
          const list = Array.isArray(epsRes.value) ? epsRes.value : [];
          setEpisodes(list);
          const seasons = Array.from(new Set(list.map((e: any) => seasonValue(e.ep_temporada ?? e.season ?? e.Temporadas ?? e.temporada ?? '1'))));
          if (seasons.length) setSeason(seasons.sort((a, b) => Number(a) - Number(b))[0]);
        } else {
          setEpisodes([]);
          setError('Não foi possível carregar os episódios.');
        }
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, [id]);

  const seasons = useMemo(() => {
    const arr = Array.from(new Set([
      ...serieSeasons,
      ...episodes.map((e: any) => seasonValue(e.ep_temporada ?? e.season ?? e.Temporadas ?? e.temporada ?? '1')),
    ].filter(Boolean)));
    const sorted = arr.sort((a, b) => Number(a) - Number(b));
    return sorted.length ? sorted : ['1'];
  }, [episodes, serieSeasons]);

  useEffect(() => {
    if (seasons.length && !seasons.includes(season)) setSeason(seasons[0]);
  }, [seasons, season]);

  const filtered = useMemo(() => {
    return episodes
      .filter((e: any) => seasonValue(e.ep_temporada ?? e.season ?? e.Temporadas ?? e.temporada ?? '1') === season)
      .sort((a: any, b: any) => epNumber(a, 0) - epNumber(b, 0));
  }, [episodes, season]);

  return (
    <Container>
      <Header>
        <BackBtn onPress={() => navigation.goBack()} accessibilityRole="button" accessibilityLabel="Voltar" hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}>
          <BackText>Voltar</BackText>
        </BackBtn>
        <Title numberOfLines={1}>{name}</Title>
      </Header>
      <Sub>Escolha uma temporada e episódio</Sub>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 12, paddingVertical: 4 }}>
        {seasons.map((s) => (
          <SeasonChip
            key={s}
            $active={s === season}
            onPress={() => setSeason(s)}
            accessibilityRole="button"
            accessibilityLabel={`Temporada ${s}`}
            accessibilityState={{ selected: s === season }}
            style={{ marginRight: 8 }}
          >
            <SeasonChipText $active={s === season}>T{s}</SeasonChipText>
          </SeasonChip>
        ))}
      </ScrollView>
      <ScrollView contentContainerStyle={{ padding: 12, paddingBottom: 30 }}>
        {loading ? <EmptyText>Carregando episódios...</EmptyText> : null}
        {!loading && error ? <EmptyText>{error}</EmptyText> : null}
        {!loading && !error && !filtered.length ? <EmptyText>Nenhum episódio encontrado para a temporada {season}.</EmptyText> : null}
        {filtered.map((ep: any, idx) => {
          const epNum = epNumber(ep, idx);
          const nameEp = epTitle(ep, epNum);
          return (
            <EpCard
              key={`${season}-${epNum}-${idx}`}
              onPress={() => navigation.navigate('SeriePlayer', { id, temp: Number(season), epid: epNum, title: name, seasonLabel: `Temporada ${season}` })}
              accessibilityRole="button"
              accessibilityLabel={`Abrir ${nameEp}, temporada ${season}`}
            >
              <EpTitle>{nameEp}</EpTitle>
              <EpMeta>Temporada {season} • Episódio {epNum}</EpMeta>
            </EpCard>
          );
        })}
      </ScrollView>
    </Container>
  );
}

export default MyEps;
