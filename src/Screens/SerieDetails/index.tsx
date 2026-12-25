import React, { useEffect, useState } from 'react';
import { ScrollView } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import { Container, Background, DarkOverlay, BannerImage, PosterFallback, Content, Title, Meta, Overview, Button, ButtonText, ButtonGhost, ButtonGhostText, StatusText, Layout, PosterCol, InfoCol } from './style';
import type { RootStackParamList } from '../../types';
import { getSeriesById, getTmdbTv, Serie, tmdbImage } from '../../services/api';
import { isTVDevice } from '../../utils/tv';

type R = RouteProp<RootStackParamList, 'SerieDetails'>;

function SerieDetails(): React.JSX.Element {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const route = useRoute<R>();
  const { id } = route.params;
  const [serie, setSerie] = useState<Serie | null>(null);
  const [tmdb, setTmdb] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [imageFailed, setImageFailed] = useState(false);
  const [bgFailed, setBgFailed] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const [local, remote] = await Promise.allSettled([getSeriesById(id), getTmdbTv(id)]);
        if (!mounted) return;
        if (local.status === 'fulfilled') setSerie(local.value);
        if (remote.status === 'fulfilled') setTmdb(remote.value);
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, [id]);

  const name = tmdb?.name || serie?.Nome || 'Série';
  const poster = tmdbImage(tmdb?.poster_path || serie?.foto || serie?.poster_path, 'w500');
  const backdrop = tmdbImage(tmdb?.backdrop_path || serie?.banner || serie?.backdrop_path || tmdb?.poster_path || serie?.foto || serie?.poster_path, 'original');
  const overview = tmdb?.overview || serie?.Descricao || 'Sem sinopse disponível.';
  const seasons = serie?.temporadas?.length ?? tmdb?.number_of_seasons;

  const posterNode = poster && !imageFailed
    ? <BannerImage source={{ uri: poster }} resizeMode="cover" onError={() => setImageFailed(true)} $tv={isTVDevice} />
    : <PosterFallback $tv={isTVDevice}><StatusText $tv={isTVDevice}>Sem imagem disponível</StatusText></PosterFallback>;

  const contentNode = (
    <Content $tv={isTVDevice}>
      {loading ? <StatusText $tv={isTVDevice}>Carregando informações...</StatusText> : null}
      <Title $tv={isTVDevice}>{name}</Title>
      <Meta $tv={isTVDevice}>{seasons ? `${seasons} temporada(s)` : 'Série'}{tmdb?.vote_average ? ` • Nota TMDB: ${Number(tmdb.vote_average).toFixed(1)}` : ''}</Meta>
      <Overview $tv={isTVDevice}>{overview}</Overview>
      <Button onPress={() => navigation.navigate('MyEps', { id })} accessibilityRole="button" accessibilityLabel={`Ver episódios de ${name}`} onFocus={() => setFocused('eps')} onBlur={() => setFocused((f)=>f==='eps'?null:f)} $focused={focused==='eps'} $tv={isTVDevice}>
        <ButtonText $tv={isTVDevice}>Ver episódios</ButtonText>
      </Button>
      <ButtonGhost onPress={() => navigation.goBack()} accessibilityRole="button" accessibilityLabel="Voltar" onFocus={() => setFocused('back')} onBlur={() => setFocused((f)=>f==='back'?null:f)} $focused={focused==='back'} $tv={isTVDevice}>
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

export default SerieDetails;
