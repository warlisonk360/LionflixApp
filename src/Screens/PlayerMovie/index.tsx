import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Linking } from 'react-native';
import { WebView } from 'react-native-webview';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import { Container, Header, BackBtn, BackText, Title, Center, Msg, OpenBtn, OpenBtnText, PlayerWrap } from './style';
import type { RootStackParamList } from '../../types';
import { getMovieByTmdbId } from '../../services/api';
import { isTVDevice } from '../../utils/tv';

type R = RouteProp<RootStackParamList, 'PlayerMovie'>;

function PlayerMovie(): React.JSX.Element {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const route = useRoute<R>();
  const { id, title } = route.params;
  const [link, setLink] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [webError, setWebError] = useState<string | null>(null);
  const [focused, setFocused] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const movie = await getMovieByTmdbId(id);
        const url = (movie?.Link || movie?.LinkMovie || '') as string;
        if (mounted) setLink(url || null);
      } catch {
        if (mounted) { setLink(null); setError('Não foi possível carregar o link.'); }
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, [id]);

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
        <Title numberOfLines={1} $tv={isTVDevice}>{title || 'Filme'}</Title>
        {link ? (
          <OpenBtn onPress={openExternal} accessibilityRole="button" accessibilityLabel="Abrir externamente" onFocus={() => setFocused('ext')} onBlur={() => setFocused((f)=>f==='ext'?null:f)} $focused={focused==='ext'} $tv={isTVDevice} style={{ marginTop: 0, marginLeft: 10, minHeight: 44, paddingVertical: 10 }}>
            <OpenBtnText $tv={isTVDevice}>Abrir externo</OpenBtnText>
          </OpenBtn>
        ) : null}
      </Header>
      {loading ? (
        <Center $tv={isTVDevice}>
          <ActivityIndicator color="#dff0d8" accessibilityLabel="Carregando" />
          <Msg $tv={isTVDevice}>Buscando link do filme...</Msg>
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
          <Msg $tv={isTVDevice}>{error || 'Nenhum link disponível para este filme.'}</Msg>
        </Center>
      )}
    </Container>
  );
}

export default PlayerMovie;
