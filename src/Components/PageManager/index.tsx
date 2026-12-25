import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import Home from '../../Screens/Home';
import MovieDetails from '../../Screens/MovieDetails';
import SerieDetails from '../../Screens/SerieDetails';
import PlayerMovie from '../../Screens/PlayerMovie';
import SeriePlayer from '../../Screens/SeriePlayer';
import Search from '../../Screens/Search';
import Categorias from '../../Screens/Categorias';
import MovieForGenres from '../../Screens/MovieForGenres';
import MyEps from '../../Screens/MyEps';
import Collections from '../../Screens/Collections';
import CollectionPlayer from '../../Screens/CollectionPlayer';
import type { RootStackParamList } from '../../types';

const Stack = createStackNavigator<RootStackParamList>();

function PagesManager(): React.JSX.Element {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="MovieDetails" component={MovieDetails} />
        <Stack.Screen name="SerieDetails" component={SerieDetails} />
        <Stack.Screen name="PlayerMovie" component={PlayerMovie} />
        <Stack.Screen name="SeriePlayer" component={SeriePlayer} />
        <Stack.Screen name="Search" component={Search} />
        <Stack.Screen name="Categorias" component={Categorias} />
        <Stack.Screen name="MovieForGenres" component={MovieForGenres} />
        <Stack.Screen name="MyEps" component={MyEps} />
        <Stack.Screen name="Collections" component={Collections} />
        <Stack.Screen name="CollectionPlayer" component={CollectionPlayer} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default PagesManager;
