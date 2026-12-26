import React, { useState } from 'react';
import { ScrollView } from 'react-native';
import {
  Background,
  BannerImage,
  Button,
  ButtonGhost,
  ButtonGhostText,
  ButtonText,
  Container,
  Content,
  DarkOverlay,
  InfoCol,
  Layout,
  Meta,
  Overview,
  PosterCol,
  PosterFallback,
  StatusText,
  Title,
} from './style';
import { isTVDevice } from '../../utils/tv';

type Props = {
  title: string;
  meta: string;
  overview: string;
  poster?: string;
  backdrop?: string;
  loading?: boolean;
  actionLabel: string;
  onAction: () => void;
  actionDisabled?: boolean;
  onBack: () => void;
};

function DetailsLayout({
  title,
  meta,
  overview,
  poster,
  backdrop,
  loading,
  actionLabel,
  onAction,
  actionDisabled,
  onBack,
}: Props): React.JSX.Element {
  const [imageFailed, setImageFailed] = useState(false);
  const [bgFailed, setBgFailed] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const posterNode = poster && !imageFailed ? (
    <BannerImage source={{ uri: poster }} resizeMode="cover" onError={() => setImageFailed(true)} $tv={isTVDevice} />
  ) : (
    <PosterFallback $tv={isTVDevice}>
      <StatusText $tv={isTVDevice}>Sem imagem disponível</StatusText>
    </PosterFallback>
  );

  const contentNode = (
    <Content $tv={isTVDevice}>
      {loading ? <StatusText $tv={isTVDevice}>Carregando informações...</StatusText> : null}
      <Title $tv={isTVDevice}>{title}</Title>
      <Meta $tv={isTVDevice}>{meta}</Meta>
      <Overview $tv={isTVDevice}>{overview}</Overview>
      <Button
        disabled={!!actionDisabled}
        activeOpacity={0.8}
        accessibilityRole="button"
        accessibilityLabel={actionLabel}
        accessibilityState={{ disabled: !!actionDisabled }}
        onPress={onAction}
        onFocus={() => setFocused('action')}
        onBlur={() => setFocused((f) => (f === 'action' ? null : f))}
        $focused={focused === 'action'}
        $tv={isTVDevice}
      >
        <ButtonText $tv={isTVDevice}>{actionLabel}</ButtonText>
      </Button>
      <ButtonGhost
        onPress={onBack}
        accessibilityRole="button"
        accessibilityLabel="Voltar"
        onFocus={() => setFocused('back')}
        onBlur={() => setFocused((f) => (f === 'back' ? null : f))}
        $focused={focused === 'back'}
        $tv={isTVDevice}
      >
        <ButtonGhostText $tv={isTVDevice}>Voltar</ButtonGhostText>
      </ButtonGhost>
    </Content>
  );

  return (
    <Container $tv={isTVDevice}>
      <Background source={backdrop && !bgFailed ? { uri: backdrop } : undefined} resizeMode="cover" onError={() => setBgFailed(true)}>
        <DarkOverlay $tv={isTVDevice}>
          <ScrollView contentContainerStyle={{ paddingBottom: 30, flexGrow: 1 }}>
            {isTVDevice ? (
              <Layout>
                <PosterCol>{posterNode}</PosterCol>
                <InfoCol>{contentNode}</InfoCol>
              </Layout>
            ) : (
              contentNode
            )}
          </ScrollView>
        </DarkOverlay>
      </Background>
    </Container>
  );
}

export default DetailsLayout;
