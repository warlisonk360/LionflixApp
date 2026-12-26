module.exports = {
  preset: 'react-native',
  transformIgnorePatterns: [
    'node_modules/(?!(\\.pnpm/.*?/node_modules/)?(react-native|@react-native|@react-navigation|react-native-gesture-handler|react-native-safe-area-context|react-native-screens|react-native-svg|react-native-webview)/)',
  ],
};
