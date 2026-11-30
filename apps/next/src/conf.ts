import { initializeApp } from 'firebase/app';

import env from './shared/utilities/env';



export const isDevelopment = process.env.NODE_ENV === 'development';
export const isProduction = process.env.NODE_ENV === 'production';



export const firebaseApp = initializeApp({
  apiKey: 'AIzaSyD0w3_nOwF59xSx4Ey7yJRbhBxBqGkV4-g',
  authDomain: 'auth.nekomi.club',
  projectId: 'fk-usapi',
  storageBucket: 'fk-usapi.appspot.com',
  messagingSenderId: '122911638615',
  appId: '1:122911638615:web:8b2bb675020b3b48cecf12',
});



export const conf = {
  domain: 'nekomi.club',
  variables: {
    authorization_cookie_name: 'nekomi:auth',

    api_url: env('NEXT_PUBLIC_NEKOMI_API_URL'),
    github_repository: 'https://github.com/nekomiclub',
    github_repository_client: 'https://github.com/nekomiclub/nekomi',
    telegram_channel: 'https://t.me/nekomiclub',

    /** @deprecated rework to css media queries */
    breakpoints: {
      breakSM: 640,
      breakMD: 768,
      breakLG: 1024,
      breakXL: 1280,
      breakXXL: 1536,
    }
  }
};



export default conf;