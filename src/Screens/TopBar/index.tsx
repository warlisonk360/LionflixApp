import React, { useState } from 'react';
import { Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import { Container, CenterContent, BtnMenu, BtnLabel, LogoText, LogoAccent } from './style';
import type { RootStackParamList } from '../../types';
import { getRandomMovies } from '../../services/api';
import { getMovieId } from '../../utils/media';
import { isTVDevice } from '../../utils/tv';

function TopBar(): React.JSX.Element {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const [focused, setFocused] = useState<string | null>(null);

  const goRandom = async () => {
    try {
      const movies = await getRandomMovies(10);
      const pick = movies?.[Math.floor(Math.random() * movies.length)];
      const id = getMovieId(pick);
      if (id != null) {navigation.navigate('MovieDetails', { id });}
    } catch {
      // mantém comportamento silencioso: ação opcional
    }
  };

  const items = [
    { key: 'home', label: 'Início', icon: '⌂', onPress: () => navigation.navigate('Home') },
    { key: 'cat', label: 'Categorias', icon: '▦', onPress: () => navigation.navigate('Categorias') },
    { key: 'rand', label: 'Aleatório', icon: '⚄', onPress: goRandom },
    { key: 'col', label: 'Coleções', icon: '❐', onPress: () => navigation.navigate('Collections') },
    { key: 'search', label: 'Buscar', icon: '⌕', onPress: () => navigation.navigate('Search') },
  ];

  return (
    <Container $tv={isTVDevice}>
      {isTVDevice ? (
        <LogoText>LION<LogoAccent>FLIX</LogoAccent></LogoText>
      ) : null}
      <CenterContent $tv={isTVDevice}>
        {items.map((item) => {
          const isFocused = focused === item.key;
          return (
            <BtnMenu
              key={item.key}
              activeOpacity={0.8}
              onPress={item.onPress}
              accessibilityRole="button"
              accessibilityLabel={item.label}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              onFocus={() => setFocused(item.key)}
              onBlur={() => setFocused((f) => (f === item.key ? null : f))}
              $focused={isFocused}
              $tv={isTVDevice}
            >
              <Text style={{ color: isFocused ? '#b7f0a8' : 'white', fontSize: isTVDevice ? 22 : 26 }} aria-hidden>
                {item.icon}
              </Text>
              {isTVDevice ? <BtnLabel $focused={isFocused}>{item.label}</BtnLabel> : null}
            </BtnMenu>
          );
        })}
      </CenterContent>
    </Container>
  );
}

export default TopBar;
