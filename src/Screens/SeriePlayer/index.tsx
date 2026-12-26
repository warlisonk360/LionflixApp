import React, { useMemo, useState } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import { NavRow, NavBtn, NavBtnText, EpInfo } from './style';
import type { Episode, RootStackParamList } from '../../types';
import { getSeriesEpisodes } from '../../services/api';
import { episodeLink, episodeNumber, episodeSeason, episodeTitle } from '../../utils/media';
import PlayerLayout from '../../Components/PlayerLayout';
import { isTVDevice } from '../../utils/tv';
import { useAsync } from '../../hooks/useAsync';

type R = RouteProp<RootStackParamList, 'SeriePlayer'>;

function SeriePlayer(): React.JSX.Element {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const { id, temp, epid, title, seasonLabel } = useRoute<R>().params;
  const [focused, setFocused] = useState<string | null>(null);

  const season = Number(temp);
  const currentEp = Number(epid);

  const { data, loading, error } = useAsync<Episode[]>(
    async () => {
      const list = await getSeriesEpisodes(id, season);
      return Array.isArray(list) ? list : [];
    },
    [id, season],
  );

  const seasonEpisodes = useMemo(() => {
    return (data ?? [])
      .filter((ep) => episodeSeason(ep) === season)
      .sort((a, b) => episodeNumber(a) - episodeNumber(b));
  }, [data, season]);

  const idx = seasonEpisodes.findIndex((ep) => episodeNumber(ep) === currentEp);
  const current = idx >= 0 ? seasonEpisodes[idx] : undefined;
  const prev = idx > 0 ? seasonEpisodes[idx - 1] : undefined;
  const next = idx >= 0 && idx < seasonEpisodes.length - 1 ? seasonEpisodes[idx + 1] : undefined;
  const link = episodeLink(current);
  const epName = episodeTitle(current);

  const goTo = (ep: Episode) => {
    const n = episodeNumber(ep);
    navigation.replace('SeriePlayer', { id, temp: season, epid: n, title, seasonLabel: `Temporada ${season}` });
  };

  return (
    <PlayerLayout
      title={title || 'Série'}
      link={link || null}
      loading={loading}
      loadingMessage="Buscando link do episódio..."
      unavailableMessage="Nenhum link disponível para este episódio."
      loadError={error ? 'Não foi possível carregar os episódios.' : null}
      onBack={() => navigation.goBack()}
      topRightLabel="Externo"
      info={<EpInfo $tv={isTVDevice}>{seasonLabel || `Temporada ${season}`} • {epName}</EpInfo>}
      footer={
        <NavRow $tv={isTVDevice}>
          <NavBtn
            disabled={!prev}
            onPress={() => prev && goTo(prev)}
            accessibilityRole="button"
            accessibilityLabel="Episódio anterior"
            accessibilityState={{ disabled: !prev }}
            onFocus={() => setFocused('prev')}
            onBlur={() => setFocused((f) => (f === 'prev' ? null : f))}
            $focused={focused === 'prev'}
            $tv={isTVDevice}
          >
            <NavBtnText $disabled={!prev}>Anterior</NavBtnText>
          </NavBtn>
          <NavBtn
            disabled={!next}
            onPress={() => next && goTo(next)}
            accessibilityRole="button"
            accessibilityLabel="Próximo episódio"
            accessibilityState={{ disabled: !next }}
            onFocus={() => setFocused('next')}
            onBlur={() => setFocused((f) => (f === 'next' ? null : f))}
            $focused={focused === 'next'}
            $tv={isTVDevice}
          >
            <NavBtnText $disabled={!next}>Próximo</NavBtnText>
          </NavBtn>
        </NavRow>
      }
    />
  );
}

export default SeriePlayer;
