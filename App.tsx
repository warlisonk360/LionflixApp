/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Container } from './style';

import PagesManager from './src/Components/PageManager';

function App(): React.JSX.Element {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor="#111e0e" />
      <Container edges={['top', 'bottom']}>
        <PagesManager />
      </Container>
    </SafeAreaProvider>
  );
}

export default App;