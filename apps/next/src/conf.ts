import { initializeApp } from 'firebase/app';

import env from './shared/utilities/env';



export const isDevelopment = process.env.NODE_ENV === 'development';
export const isProduction = process.env.NODE_ENV === 'production';



export const firebaseApp = initializeApp({
  apiKey: env('NEXT_PUBLIC_FIREBASE_API_KEY'),
  authDomain: env('NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN'),
  projectId: env('NEXT_PUBLIC_FIREBASE_PROJECT_ID'),
  storageBucket: env('NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET'),
  messagingSenderId: env('NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID'),
  appId: env('NEXT_PUBLIC_FIREBASE_APP_ID'),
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