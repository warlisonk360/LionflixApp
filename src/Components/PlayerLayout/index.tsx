import React, { useState } from 'react';
import { ActivityIndicator, Linking } from 'react-native';
import { WebView } from 'react-native-webview';
import {
  BackBtn,
  BackText,
  Center,
  Container,
  Header,
  Msg,
  OpenBtn,
  OpenBtnText,
  PlayerWrap,
  Title,
} from './style';
import { isTVDevice } from '../../utils/tv';

type Props = {
  title: string;
  link?: string | null;
  loading: boolean;
  loadingMessage: string;
  unavailableMessage: string;
  loadError?: string | null;
  onBack: () => void;
  topRightLabel?: string;
  info?: React.ReactNode;
  footer?: React.ReactNode;
};

function PlayerLayout({
  title,
  link,
  loading,
  loadingMessage,
  unavailableMessage,
  loadError,
  onBack,
  topRightLabel = 'Abrir externo',
  info,
  footer,
}: Props): React.JSX.Element {
  const [webError, setWebError] = useState<string | null>(null);
  const [openError, setOpenError] = useState<string | null>(null);
  const [focused, setFocused] = useState<string | null>(null);

  const openExternal = async () => {
    if (!link) {return;}
    try {
      setOpenError(null);
      await Linking.openURL(link);
    } catch {
      setOpenError('Não foi possível abrir o link neste dispositivo.');
    }
  };

  return (
    <Container $tv={isTVDevice}>
      <Header $tv={isTVDevice}>
        <BackBtn
          onPress={onBack}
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
        <Title numberOfLines={1} $tv={isTVDevice}>{title}</Title>
        {link ? (
          <OpenBtn
            onPress={openExternal}
            accessibilityRole="button"
            accessibilityLabel={topRightLabel}
            onFocus={() => setFocused('ext')}
            onBlur={() => setFocused((f) => (f === 'ext' ? null : f))}
            $focused={focused === 'ext'}
            $tv={isTVDevice}
            style={{ marginTop: 0, marginLeft: 10, minHeight: 44, paddingVertical: 10 }}
          >
            <OpenBtnText $tv={isTVDevice}>{topRightLabel}</OpenBtnText>
          </OpenBtn>
        ) : null}
      </Header>
      {info}
      {loading ? (
        <Center $tv={isTVDevice}>
          <ActivityIndicator color="#dff0d8" accessibilityLabel="Carregando" />
          <Msg $tv={isTVDevice}>{loadingMessage}</Msg>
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
          {webError || openError ? (
            <Center $tv={isTVDevice}>
              <Msg $tv={isTVDevice}>{webError || openError}</Msg>
              <OpenBtn onPress={openExternal} accessibilityRole="button" accessibilityLabel="Abrir link externamente">
                <OpenBtnText $tv={isTVDevice}>Abrir link externamente</OpenBtnText>
              </OpenBtn>
            </Center>
          ) : null}
        </PlayerWrap>
      ) : (
        <Center $tv={isTVDevice}>
          <Msg $tv={isTVDevice}>{loadError || openError || unavailableMessage}</Msg>
        </Center>
      )}
      {footer}
    </Container>
  );
}

export default PlayerLayout;
