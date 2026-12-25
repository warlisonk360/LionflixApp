import { NativeModules } from 'react-native';

type NativeAppVersion = {
  versionName?: string;
  versionCode?: number;
};

const native = (NativeModules.AppVersion || {}) as NativeAppVersion;

export const APP_VERSION_NAME = native.versionName || '1.0.0';
export const APP_VERSION_CODE = native.versionCode || 1;
