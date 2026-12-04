import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'id.canacreid.conterku',
  appName: 'ConterKu',
  webDir: 'www',
  backgroundColor: '#FFFDF5',
  android: {
    backgroundColor: '#FFFDF5',
    allowMixedContent: false,
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 900,
      launchAutoHide: true,
      backgroundColor: '#FFFDF5',
      androidScaleType: 'CENTER_CROP',
      showSpinner: false,
    },
    StatusBar: {
      style: 'DARK',
      backgroundColor: '#FFFDF5',
      overlaysWebView: false,
    },
  },
};

export default config;
