import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faGrip, faDice, faHome, faSearch, faLayerGroup } from '@fortawesome/free-solid-svg-icons';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import { Container, CenterContent, BtnMenu, BtnLabel, LogoText, LogoAccent } from './style';
import type { RootStackParamList } from '../../types';
import { getRandomMovies } from '../../services/api';
import { isTVDevice } from '../../utils/tv';

function TopBar(): React.JSX.Element {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const [focused, setFocused] = useState<string | null>(null);

  const goRandom = async () => {
    try {
      const movies = await getRandomMovies();
      const pick = movies?.[Math.floor(Math.random() * movies.length)];
      const id = pick?.Id_Tmdb ?? pick?.idTmdb ?? pick?.id;
      if (id != null) navigation.navigate('MovieDetails', { id });
    } catch {
      // ignore
    }
  };

  const items = [
    { key: 'home', label: 'Início', icon: faHome, onPress: () => navigation.navigate('Home') },
    { key: 'cat', label: 'Categorias', icon: faGrip, onPress: () => navigation.navigate('Categorias') },
    { key: 'rand', label: 'Aleatório', icon: faDice, onPress: goRandom },
    { key: 'col', label: 'Coleções', icon: faLayerGroup, onPress: () => navigation.navigate('Collections') },
    { key: 'search', label: 'Buscar', icon: faSearch, onPress: () => navigation.navigate('Search') },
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
              <FontAwesomeIcon icon={item.icon} color={isFocused ? '#b7f0a8' : 'white'} size={isTVDevice ? 24 : 28} />
              {isTVDevice ? <BtnLabel $focused={isFocused}>{item.label}</BtnLabel> : null}
            </BtnMenu>
          );
        })}
      </CenterContent>
    </Container>
  );
}

export default TopBar;
