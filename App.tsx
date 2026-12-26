import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import styled from 'styled-components/native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import Home from './src/Screens/Home';
import MovieDetails from './src/Screens/MovieDetails';
import SerieDetails from './src/Screens/SerieDetails';
import Series from './src/Screens/Series';
import PlayerMovie from './src/Screens/PlayerMovie';
import SeriePlayer from './src/Screens/SeriePlayer';
import Search from './src/Screens/Search';
import Categorias from './src/Screens/Categorias';
import MovieForGenres from './src/Screens/MovieForGenres';
import MyEps from './src/Screens/MyEps';
import Collections from './src/Screens/Collections';
import CollectionPlayer from './src/Screens/CollectionPlayer';
import type { RootStackParamList } from './src/types';

const Stack = createStackNavigator<RootStackParamList>();

const Container = styled(SafeAreaView)`
  background-color: #111e0e;
  flex: 1;
`;

function App(): React.JSX.Element {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor="#111e0e" />
      <Container edges={['top', 'bottom']}>
        <NavigationContainer>
          <Stack.Navigator initialRouteName="Home" screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Home" component={Home} />
            <Stack.Screen name="MovieDetails" component={MovieDetails} />
            <Stack.Screen name="Series" component={Series} />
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
      </Container>
    </SafeAreaProvider>
  );
}

export default App;
