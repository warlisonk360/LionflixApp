import React, { useRef, useState } from 'react';
import { FlatList, Text, findNodeHandle } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import { Container, Header, Title, BackBtn, BackText, InputRow, SearchInput, SearchButton, SearchButtonText, ResultItem, Row, Poster, PosterFallback, ResultText, EmptyText } from './style';
import type { Movie, RootStackParamList, Serie } from '../../types';
import { getSeriesList, searchMovies, tmdbImage } from '../../services/api';
import { getMovieId, getMoviePoster, getMovieTitle, getSerieId, getSeriePoster, getSerieTitle } from '../../utils/media';
import { isTVDevice } from '../../utils/tv';
import { useBrokenImages } from '../../hooks/useBrokenImages';
import { useFocusKey } from '../../hooks/useFocusKey';

type Result = { kind: 'movie' | 'serie'; id: number | string; name: string; poster?: string };

const FocusInput: any = SearchInput;
const FocusButton: any = SearchButton;
const FocusBack: any = BackBtn;

function Search(): React.JSX.Element {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const [term, setTerm] = useState('');
  const [results, setResults] = useState<Result[]>([]);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { isBroken, markBroken } = useBrokenImages();
  const { isFocused, bind } = useFocusKey<string>();
  const [backNode, setBackNode] = useState<number | null>(null);
  const [inputNode, setInputNode] = useState<number | null>(null);
  const [goNode, setGoNode] = useState<number | null>(null);

  const handleSearch = async () => {
    const q = term.trim();
    if (!q || loading) {return;}
    setLoading(true);
    setDone(true);
    setError(null);
    try {
      const [moviesRes, seriesRes] = await Promise.allSettled([searchMovies(q), getSeriesList({ q, query: q })]);
      const movies: Result[] = moviesRes.status === 'fulfilled'
        ? (moviesRes.value.items || []).flatMap((m: Movie) => {
            const id = getMovieId(m);
            return id == null ? [] : [{ kind: 'movie' as const, id, name: getMovieTitle(m), poster: tmdbImage(getMoviePoster(m), 'w300') }];
          })
        : [];
      const series: Result[] = seriesRes.status === 'fulfilled'
        ? (seriesRes.value.items || []).flatMap((s: Serie) => {
            const id = getSerieId(s);
            return id == null ? [] : [{ kind: 'serie' as const, id, name: getSerieTitle(s), poster: tmdbImage(getSeriePoster(s), 'w300') }];
          })
        : [];
      if (moviesRes.status === 'rejected' && seriesRes.status === 'rejected') {
        throw moviesRes.reason;
      }
      if (moviesRes.status === 'rejected' || seriesRes.status === 'rejected') {
        setError('Alguns resultados não puderam ser carregados.');
      }
      setResults([...movies, ...series]);
    } catch {
      setResults([]);
      setError('Não foi possível buscar agora. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container $tv={isTVDevice}>
      <Header $tv={isTVDevice}>
        <FocusBack
          ref={(node: any) => { setBackNode(findNodeHandle(node)); }}
          onPress={() => navigation.goBack()}
          accessibilityRole="button"
          accessibilityLabel="Voltar"
          hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
          {...bind('back')}
          nextFocusDown={inputNode ?? undefined}
          $focused={isFocused('back')}
          $tv={isTVDevice}
        >
          <BackText $tv={isTVDevice}>Voltar</BackText>
        </FocusBack>
        <Title $tv={isTVDevice}>Buscar</Title>
      </Header>
      <InputRow $tv={isTVDevice}>
        <FocusInput
          ref={(node: any) => { setInputNode(findNodeHandle(node)); }}
          value={term}
          onChangeText={setTerm}
          placeholder="Digite o nome do filme ou série..."
          placeholderTextColor="#9db093"
          onSubmitEditing={handleSearch}
          returnKeyType="search"
          accessibilityLabel="Buscar filme ou série"
          autoCapitalize="none"
          autoCorrect={false}
          clearButtonMode="while-editing"
          autoFocus={isTVDevice}
          focusable={true}
          nextFocusUp={backNode ?? undefined}
          nextFocusRight={goNode ?? undefined}
          {...bind('input')}
          $focused={isFocused('input')}
          $tv={isTVDevice}
        />
        <FocusButton
          ref={(node: any) => { setGoNode(findNodeHandle(node)); }}
          onPress={handleSearch}
          accessibilityRole="button"
          accessibilityLabel="Buscar"
          accessibilityState={{ disabled: loading, busy: loading }}
          disabled={loading}
          focusable={true}
          nextFocusUp={backNode ?? undefined}
          nextFocusLeft={inputNode ?? undefined}
          {...bind('go')}
          $focused={isFocused('go')}
          $tv={isTVDevice}
        >
          <SearchButtonText $tv={isTVDevice}>{loading ? '...' : 'Ir'}</SearchButtonText>
        </FocusButton>
      </InputRow>
      <FlatList
        data={results}
        keyExtractor={(item) => `${item.kind}-${item.id}`}
        contentContainerStyle={{ padding: isTVDevice ? 24 : 12, paddingBottom: 30 }}
        renderItem={({ item }) => {
          const key = `${item.kind}-${item.id}`;
          const showPoster = !!item.poster && !isBroken(key);
          const label = item.kind === 'serie' ? 'Série' : 'Filme';
          return (
            <ResultItem
              onPress={() => navigation.navigate(item.kind === 'serie' ? 'SerieDetails' : 'MovieDetails', { id: item.id })}
              accessibilityRole="button"
              accessibilityLabel={`Abrir ${item.name}`}
              {...bind(key)}
              $focused={isFocused(key)}
              $tv={isTVDevice}
            >
              <Row>
                {showPoster ? <Poster source={{ uri: item.poster }} onError={() => markBroken(key)} $tv={isTVDevice} /> : <PosterFallback $tv={isTVDevice} />}
                <Text style={{ flex: 1 }}>
                  <ResultText numberOfLines={2} $tv={isTVDevice}>{item.name}</ResultText>
                  <EmptyText $tv={false}> {label}</EmptyText>
                </Text>
              </Row>
            </ResultItem>
          );
        }}
        ListEmptyComponent={<EmptyText $tv={isTVDevice}>{loading ? 'Buscando...' : error ? error : done ? 'Nenhum resultado encontrado.' : 'Pesquise um filme ou série pelo nome.'}</EmptyText>}
      />
    </Container>
  );
}

export default Search;
