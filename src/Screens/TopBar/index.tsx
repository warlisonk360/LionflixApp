import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import { Container, CenterContent, BtnMenu, BtnLabel, LogoText, LogoAccent, IconBadge } from './style';
import type { RootStackParamList } from '../../types';
import { getRandomMovies } from '../../services/api';
import { getMovieId } from '../../utils/media';
import { isTVDevice } from '../../utils/tv';
import { CircleLetterSIcon, CollectionIcon, GridIcon, HomeIcon, RandomIcon, SearchIcon } from './icons';

type Props = { nextFocusDownId?: number | null };

function TopBar({ nextFocusDownId }: Props): React.JSX.Element {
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
    { key: 'home', label: 'Início', Icon: HomeIcon, onPress: () => navigation.navigate('Home') },
    { key: 'cat', label: 'Categorias', Icon: GridIcon, onPress: () => navigation.navigate('Categorias') },
    { key: 'series', label: 'Séries', Icon: CircleLetterSIcon, onPress: () => navigation.navigate('Series') },
    { key: 'rand', label: 'Aleatório', Icon: RandomIcon, onPress: goRandom },
    { key: 'col', label: 'Coleções', Icon: CollectionIcon, onPress: () => navigation.navigate('Collections') },
    { key: 'search', label: 'Buscar', Icon: SearchIcon, onPress: () => navigation.navigate('Search') },
  ];

  return (
    <Container $tv={isTVDevice}>
      {isTVDevice ? (
        <LogoText>LION<LogoAccent>FLIX</LogoAccent></LogoText>
      ) : null}
      <CenterContent $tv={isTVDevice}>
        {items.map((item) => {
          const isFocused = focused === item.key;
          const iconColor = isFocused ? '#bff3a4' : '#edf6e8';
          const Icon = item.Icon;
          return (
            <BtnMenu
              key={item.key}
              activeOpacity={0.85}
              onPress={item.onPress}
              accessibilityRole="button"
              accessibilityLabel={item.label}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              onFocus={() => setFocused(item.key)}
              onBlur={() => setFocused((f) => (f === item.key ? null : f))}
              nextFocusDown={nextFocusDownId ?? undefined}
              $focused={isFocused}
              $tv={isTVDevice}
            >
              <IconBadge $focused={isFocused} $tv={isTVDevice}>
                <Icon color={iconColor} size={isTVDevice ? 22 : 24} />
              </IconBadge>
              {isTVDevice ? <BtnLabel $focused={isFocused} $tv={isTVDevice}>{item.label}</BtnLabel> : null}
            </BtnMenu>
          );
        })}
      </CenterContent>
    </Container>
  );
}

export default TopBar;
