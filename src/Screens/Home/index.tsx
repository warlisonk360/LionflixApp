import React, { useState } from 'react';
import { RefreshControl, ScrollView } from 'react-native';
import { Container, SectionWrap, SectionTitle, StatusText, RetryButton, RetryText, TvLayout, TvHero, TvRail } from './style';
import TopBar from '../TopBar';
import Banner from '../Banner';
import MediaList from '../../Components/MediaList';
import VersionControl from '../../Components/VersionControl';
import { getHome, HomeData } from '../../services/api';
import { isTVDevice } from '../../utils/tv';
import { useAsync } from '../../hooks/useAsync';

function Home(): React.JSX.Element {
  const { data, loading, error, reload } = useAsync<HomeData>(() => getHome(), []);
  const [refreshing, setRefreshing] = useState(false);
  const [bannerWatchNode, setBannerWatchNode] = useState<number | null>(null);

  const onRefresh = async () => {
    setRefreshing(true);
    await reload();
    setRefreshing(false);
  };

  const movies = data?.featured_movies ?? [];
  const series = data?.featured_series ?? [];
  const bannerMovie = data?.banners?.[0] ?? movies[0] ?? null;

  const body = (
    <>
      {loading && !refreshing ? <StatusText $tv={isTVDevice}>Carregando conteúdo...</StatusText> : null}
      {!loading && error ? (
        <>
          <StatusText $tv={isTVDevice} accessibilityLiveRegion="polite">Não foi possível carregar o conteúdo.</StatusText>
          <RetryButton onPress={() => { void reload(); }} accessibilityRole="button" accessibilityLabel="Tentar carregar novamente">
            <RetryText>Tentar novamente</RetryText>
          </RetryButton>
        </>
      ) : null}
      {isTVDevice ? (
        <>
          <TvRail><MediaList kind="movie" list={movies} title="Filmes em destaque" /></TvRail>
          <TvRail>
            <SectionTitle $tv={isTVDevice}>Séries</SectionTitle>
            <MediaList kind="serie" list={series} />
          </TvRail>
        </>
      ) : (
        <>
          <SectionWrap><MediaList kind="movie" list={movies} title="Filmes em destaque" /></SectionWrap>
          <SectionWrap>
            <SectionTitle $tv={false}>Séries</SectionTitle>
            <MediaList kind="serie" list={series} />
          </SectionWrap>
        </>
      )}
      {!loading && !movies.length && !series.length ? <StatusText $tv={isTVDevice}>Nenhum conteúdo disponível no momento.</StatusText> : null}
      <VersionControl />
    </>
  );

  return (
    <Container $tv={isTVDevice}>
      <TopBar nextFocusDownId={bannerWatchNode} />
      <ScrollView refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { void onRefresh(); }} tintColor="#dff0d8" />}>
        {isTVDevice ? (
          <TvLayout>
            <TvHero><Banner movie={bannerMovie} loading={loading} onWatchNode={setBannerWatchNode} /></TvHero>
            {body}
          </TvLayout>
        ) : (
          <>
            <Banner movie={bannerMovie} loading={loading} onWatchNode={setBannerWatchNode} />
            {body}
          </>
        )}
      </ScrollView>
    </Container>
  );
}

export default Home;
