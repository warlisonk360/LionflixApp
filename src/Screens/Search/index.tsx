import React, { useState } from 'react';
import { FlatList, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import { Container, Header, Title, BackBtn, BackText, InputRow, SearchInput, SearchButton, SearchButtonText, ResultItem, Row, Poster, PosterFallback, ResultText, EmptyText } from './style';
import type { RootStackParamList } from '../../types';
import { Movie, searchMovies, tmdbImage } from '../../services/api';
import { isTVDevice } from '../../utils/tv';

function Search(): React.JSX.Element {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const [term, setTerm] = useState('');
  const [results, setResults] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const [focusedKey, setFocusedKey] = useState<string | null>(null);

  const handleSearch = async () => {
    const q = term.trim();
    if (!q || loading) return;
    setLoading(true);
    setDone(true);
    setError(null);
    try {
      const data = await searchMovies(q);
      setResults(Array.isArray(data) ? data : []);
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
        <BackBtn onPress={() => navigation.goBack()} accessibilityRole="button" accessibilityLabel="Voltar" hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }} onFocus={() => setFocusedKey('back')} onBlur={() => setFocusedKey((k)=>k==='back'?null:k)} $focused={focusedKey==='back'} $tv={isTVDevice}>
          <BackText $tv={isTVDevice}>Voltar</BackText>
        </BackBtn>
        <Title $tv={isTVDevice}>Buscar</Title>
      </Header>
      <InputRow $tv={isTVDevice}>
        <SearchInput
          value={term}
          onChangeText={setTerm}
          placeholder="Digite o nome do filme..."
          placeholderTextColor="#9db093"
          onSubmitEditing={handleSearch}
          returnKeyType="search"
          accessibilityLabel="Buscar filme"
          autoCapitalize="none"
          autoCorrect={false}
          clearButtonMode="while-editing"
          $tv={isTVDevice}
        />
        <SearchButton onPress={handleSearch} accessibilityRole="button" accessibilityLabel="Buscar" accessibilityState={{ disabled: loading, busy: loading }} disabled={loading} onFocus={() => setFocusedKey('go')} onBlur={() => setFocusedKey((k)=>k==='go'?null:k)} $focused={focusedKey==='go'} $tv={isTVDevice}>
          <SearchButtonText $tv={isTVDevice}>{loading ? '...' : 'Ir'}</SearchButtonText>
        </SearchButton>
      </InputRow>
      <FlatList
        data={results}
        keyExtractor={(item, idx) => String(item.Id_Tmdb ?? item.idTmdb ?? item.id ?? idx)}
        contentContainerStyle={{ padding: isTVDevice ? 24 : 12, paddingBottom: 30 }}
        renderItem={({ item, index }) => {
          const id = item.Id_Tmdb ?? item.idTmdb ?? (item as any).idtmdb ?? item.id;
          const poster = tmdbImage(item.Poster || item.poster_path || (item as any).foto, 'w300');
          const key = String(id ?? index);
          const showPoster = !!poster && !brokenImages[key];
          const name = item.NameMovie || item.Nome || (item as any).nome || item.title || 'Sem nome';
          const focused = focusedKey === key;
          return (
            <ResultItem
              onPress={() => { if (id != null) navigation.navigate('MovieDetails', { id }); }}
              accessibilityRole="button"
              accessibilityLabel={`Abrir ${name}`}
              accessibilityState={{ disabled: id == null }}
              disabled={id == null}
              onFocus={() => setFocusedKey(key)}
              onBlur={() => setFocusedKey((k)=>k===key?null:k)}
              $focused={focused}
              $tv={isTVDevice}
            >
              <Row>
                {showPoster ? <Poster source={{ uri: poster }} onError={() => setBrokenImages((p) => ({ ...p, [key]: true }))} $tv={isTVDevice} /> : <PosterFallback $tv={isTVDevice} />}
                <Text style={{ flex: 1 }}>
                  <ResultText numberOfLines={2} $tv={isTVDevice}>{name}</ResultText>
                </Text>
              </Row>
            </ResultItem>
          );
        }}
        ListEmptyComponent={<EmptyText $tv={isTVDevice}>{loading ? 'Buscando...' : error ? error : done ? 'Nenhum resultado encontrado.' : 'Pesquise um filme pelo nome.'}</EmptyText>}
      />
    </Container>
  );
}

export default Search;
