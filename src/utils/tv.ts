import { Dimensions, Platform } from 'react-native';

// Overrides manuais para teste:
// - FORCE_TV_UI=true: força layout TV
// - FORCE_MOBILE_UI=true: força layout celular (útil no Waydroid/janela grande)
export const FORCE_TV_UI = false;
export const FORCE_MOBILE_UI = false;

const { width, height } = Dimensions.get('window');
const shortest = Math.min(width, height);
const longest = Math.max(width, height);

// Detecção automática:
// 1) Platform.isTV: Android TV / Google TV oficial.
// 2) Fallback heurístico: Android com tela grande (tipo TV box/tablet em modo paisagem),
//    usando dp (React Native já usa density-independent pixels).
//    Limite: shortest >= 540dp e longest >= 960dp cobre 960x540 / 1280x720 etc.
//    Em janelas desktop muito grandes (ex.: Waydroid), pode dar falso positivo;
//    nesse caso use FORCE_MOBILE_UI=true.
const looksLikeLargeAndroidDisplay =
  Platform.OS === 'android' && shortest >= 540 && longest >= 960;

export const isTVDevice = Boolean(
  !FORCE_MOBILE_UI && (Platform.isTV || FORCE_TV_UI || looksLikeLargeAndroidDisplay),
);
