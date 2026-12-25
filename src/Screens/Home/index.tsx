import React, { useEffect, useState } from 'react';
import { RefreshControl, ScrollView } from 'react-native';
import { Container, SectionWrap, SectionTitle, StatusText, RetryButton, RetryText, TvLayout, TvHero, TvRail } from './style';
import TopBar from '../TopBar';
import Banner from '../Banner';
import ListMovie from '../../Components/ListMovie';
import ListSerie from '../../Components/ListSerie';
import VersionControl from '../../Components/VersionControl';
import { getSeriesList, getTopTenMovies, Movie, Serie } from '../../services/api';
import { isTVDevice } from '../../utils/tv';

function Home(): React.JSX.Element {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [series, setSeries] = useState<Serie[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    try {
      setError(null);
      const [m, s] = await Promise.allSettled([getTopTenMovies(), getSeriesList()]);
      let hadError = false;
      if (m.status === 'fulfilled') setMovies(Array.isArray(m.value) ? m.value : []);
      else hadError = true;
      if (s.status === 'fulfilled') {
        const list = Array.isArray(s.value) ? s.value : [];
        setSeries([...list].reverse());
      } else {
        hadError = true;
      }
      if (hadError) setError('Não foi possível carregar parte do conteúdo.');
    } catch {
      setError('Não foi possível carregar o conteúdo.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => { load(); }, []);

  const onRefresh = () => { setRefreshing(true); load(); };

  return (
    <Container $tv={isTVDevice}>
      <TopBar />
      <ScrollView refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#dff0d8" />}>
        {isTVDevice ? (
          <TvLayout>
            <TvHero>
              <Banner />
            </TvHero>
            {loading ? <StatusText $tv={isTVDevice}>Carregando conteúdo...</StatusText> : null}
            {!loading && error ? (
              <>
                <StatusText $tv={isTVDevice} accessibilityLiveRegion="polite">{error}</StatusText>
                <RetryButton onPress={load} accessibilityRole="button" accessibilityLabel="Tentar carregar novamente">
                  <RetryText>Tentar novamente</RetryText>
                </RetryButton>
              </>
            ) : null}
            <TvRail>
              <ListMovie list={movies} title="Filmes em destaque" />
            </TvRail>
            <TvRail>
              <SectionTitle $tv={isTVDevice}>Séries</SectionTitle>
              <ListSerie list={series} />
            </TvRail>
            {!loading && !movies.length && !series.length ? <StatusText $tv={isTVDevice}>Nenhum conteúdo disponível no momento.</StatusText> : null}
            <VersionControl />
          </TvLayout>
        ) : (
          <>
            <Banner />
            {loading ? <StatusText $tv={false}>Carregando conteúdo...</StatusText> : null}
            {!loading && error ? (
              <>
                <StatusText $tv={false} accessibilityLiveRegion="polite">{error}</StatusText>
                <RetryButton onPress={load} accessibilityRole="button" accessibilityLabel="Tentar carregar novamente">
                  <RetryText>Tentar novamente</RetryText>
                </RetryButton>
              </>
            ) : null}
            <SectionWrap>
              <ListMovie list={movies} title="Filmes em destaque" />
            </SectionWrap>
            <SectionWrap>
              <SectionTitle $tv={false}>Series</SectionTitle>
              <ListSerie list={series} />
            </SectionWrap>
            {!loading && !movies.length && !series.length ? <StatusText $tv={false}>Nenhum conteúdo disponível no momento.</StatusText> : null}
            <VersionControl />
          </>
        )}
      </ScrollView>
    </Container>
  );
}

export default Home;
