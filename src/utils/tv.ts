import { Dimensions, Platform } from 'react-native';

const { width, height } = Dimensions.get('window');
const shortest = Math.min(width, height);
const longest = Math.max(width, height);

// 1) Platform.isTV: Android TV / Google TV oficial.
// 2) Heurística para Android com tela grande (TV box / desktop / Waydroid).
const looksLikeLargeAndroidDisplay = Platform.OS === 'android' && shortest >= 540 && longest >= 960;

export const isTVDevice = Boolean(Platform.isTV || looksLikeLargeAndroidDisplay);
