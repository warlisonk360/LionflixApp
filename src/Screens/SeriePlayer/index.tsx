import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Linking } from 'react-native';
import { WebView } from 'react-native-webview';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import { Container, Header, BackBtn, BackText, Title, Center, Msg, NavRow, NavBtn, NavBtnText, EpInfo, OpenBtn, OpenBtnText, PlayerWrap } from './style';
import type { RootStackParamList } from '../../types';
import { Episode, getSeriesEpisodes } from '../../services/api';
import { isTVDevice } from '../../utils/tv';

type R = RouteProp<RootStackParamList, 'SeriePlayer'>;

function SeriePlayer(): React.JSX.Element {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const route = useRoute<R>();
  const { id, temp, epid, title, seasonLabel } = route.params;
  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [webError, setWebError] = useState<string | null>(null);
  const [focused, setFocused] = useState<string | null>(null);

  const season = String(temp);
  const currentEp = String(epid);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const data = await getSeriesEpisodes(id);
        if (mounted) setEpisodes(Array.isArray(data) ? data : []);
      } catch {
        if (mounted) { setEpisodes([]); setError('Não foi possível carregar os episódios.'); }
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, [id]);

  const seasonValue = (raw: any) => {
    const v = String(raw ?? '1').trim();
    const m = v.match(/(\d+)/);
    return m ? String(Number(m[1])) : v || '1';
  };
  const epNumber = (ep: any, i: number) => {
    const raw = ep?.ep_numero ?? ep?.episode ?? ep?.Ep ?? i + 1;
    const n = Number(String(raw).match(/(\d+)/)?.[1] ?? i + 1);
    return Number.isFinite(n) && n > 0 ? n : i + 1;
  };

  const seasonEpisodes = useMemo(() => {
    return episodes
      .filter((ep: any) => seasonValue(ep.ep_temporada ?? ep.season ?? ep.Temporadas ?? ep.temporada ?? '1') === seasonValue(season))
      .sort((a: any, b: any) => epNumber(a, 0) - epNumber(b, 0));
  }, [episodes, season]);

  const idx = seasonEpisodes.findIndex((ep: any, i) => String(epNumber(ep, i)) === String(Number(currentEp)));
  const current: any = idx >= 0 ? seasonEpisodes[idx] : undefined;
  const prev: any = idx > 0 ? seasonEpisodes[idx - 1] : undefined;
  const next: any = idx >= 0 && idx < seasonEpisodes.length - 1 ? seasonEpisodes[idx + 1] : undefined;
  const link = (current?.ep_link || current?.Link || current?.link || '') as string;
  const epName = (current?.ep_titulo || current?.Nome_Ep || current?.name) || `Episódio ${currentEp}`;

  const goTo = (ep: any) => {
    const n = epNumber(ep, 0);
    if (n == null) return;
    setError(null);
    setWebError(null);
    navigation.replace('SeriePlayer', { id, temp: Number(season), epid: Number(n), title, seasonLabel: `Temporada ${seasonValue(season)}` });
  };

  const openExternal = async () => {
    if (!link) return;
    try {
      setError(null);
      await Linking.openURL(link);
    } catch {
      setError('Não foi possível abrir o link neste dispositivo.');
    }
  };

  return (
    <Container $tv={isTVDevice}>
      <Header $tv={isTVDevice}>
        <BackBtn onPress={() => navigation.goBack()} accessibilityRole="button" accessibilityLabel="Voltar" hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }} onFocus={() => setFocused('back')} onBlur={() => setFocused((f)=>f==='back'?null:f)} $focused={focused==='back'} $tv={isTVDevice}>
          <BackText $tv={isTVDevice}>Voltar</BackText>
        </BackBtn>
        <Title numberOfLines={1} $tv={isTVDevice}>{title || 'Série'}</Title>
        {link ? (
          <OpenBtn onPress={openExternal} accessibilityRole="button" accessibilityLabel="Abrir externamente" onFocus={() => setFocused('ext')} onBlur={() => setFocused((f)=>f==='ext'?null:f)} $focused={focused==='ext'} $tv={isTVDevice} style={{ marginTop: 0, marginLeft: 10, minHeight: 44, paddingVertical: 10 }}>
            <OpenBtnText $tv={isTVDevice}>Externo</OpenBtnText>
          </OpenBtn>
        ) : null}
      </Header>
      <EpInfo $tv={isTVDevice}>{seasonLabel || `Temporada ${season}`} • {epName}</EpInfo>
      {loading ? (
        <Center $tv={isTVDevice}>
          <ActivityIndicator color="#dff0d8" accessibilityLabel="Carregando" />
          <Msg $tv={isTVDevice}>Buscando link do episódio...</Msg>
        </Center>
      ) : link ? (
        <PlayerWrap>
          <WebView
            source={{ uri: link }}
            style={{ flex: 1, backgroundColor: '#000' }}
            allowsFullscreenVideo
            javaScriptEnabled
            domStorageEnabled
            mediaPlaybackRequiresUserAction={false}
            setSupportMultipleWindows={false}
            onError={() => setWebError('Não foi possível carregar o player interno.')}
            onHttpError={() => setWebError('Não foi possível carregar o player interno.')}
          />
          {webError ? (
            <Center $tv={isTVDevice}>
              <Msg $tv={isTVDevice}>{webError}</Msg>
              <OpenBtn onPress={openExternal} accessibilityRole="button" accessibilityLabel="Abrir link externamente">
                <OpenBtnText $tv={isTVDevice}>Abrir link externamente</OpenBtnText>
              </OpenBtn>
            </Center>
          ) : null}
        </PlayerWrap>
      ) : (
        <Center $tv={isTVDevice}>
          <Msg $tv={isTVDevice}>{error || 'Nenhum link disponível para este episódio.'}</Msg>
        </Center>
      )}
      <NavRow $tv={isTVDevice}>
        <NavBtn
          disabled={!prev}
          onPress={() => prev && goTo(prev)}
          accessibilityRole="button"
          accessibilityLabel="Episódio anterior"
          accessibilityState={{ disabled: !prev }}
          onFocus={() => setFocused('prev')}
          onBlur={() => setFocused((f)=>f==='prev'?null:f)}
          $focused={focused==='prev'}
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
          onBlur={() => setFocused((f)=>f==='next'?null:f)}
          $focused={focused==='next'}
          $tv={isTVDevice}
        >
          <NavBtnText $disabled={!next}>Próximo</NavBtnText>
        </NavBtn>
      </NavRow>
    </Container>
  );
}

export default SeriePlayer;
