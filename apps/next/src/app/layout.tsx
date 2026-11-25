import '~/styles/styles.scss';
import '@nekomi/ui/styles';

import { NotificationsContainer } from '@nekomi/ui/shared/ui/Notifications';
import { Cormorant_Garamond, Manrope } from 'next/font/google';
import { SkeletonTheme } from 'react-loading-skeleton';
import { ToastContainer } from 'react-toastify';

import conf from '~/conf';
import { ErrorNoConnection } from '~/shared/components/Errors';
import Footer from '~/shared/components/Footer';
import StateProvider from '~/shared/components/StateProvider';
import { getAuthorizationToken } from '~/shared/lib/auth-lib';
import { getCachedUser } from '~/shared/lib/cached-api';
import { IUserState } from '~/shared/store/reducers/userSlice';
import { ILayoutProps } from '~/shared/types/PagesParams';
import { NoConnectionTypeErrorCodes, SessionTimeoutErrorCodes } from '~/shared/types/types';
import siteMetadata from '~/shared/utilities/site-metadata';
import { NavigationWidget } from '~/shared/widgets/NavigationWidget';



// eslint-disable-next-line react-refresh/only-export-components
export const metadata = siteMetadata({});



const fontManrope = Manrope({
  weight: ['400', '700'],
  fallback: ['system-ui'],
  subsets: ['cyrillic', 'latin'],
  variable: '--font-manrope'
});

const fontCG = Cormorant_Garamond({
  weight: ['700'],
  fallback: ['system-ui'],
  subsets: ['cyrillic', 'latin'],
  variable: '--font-cormorant'
});



export default async function RootLayout({ children, params }: ILayoutProps) {
  const authToken = await getAuthorizationToken();

  let isServerAlive = true;
  let isSessionExpired = false;
  let user: IUserState | undefined = undefined;



  // Get user by cookie
  if (authToken) {
    const userRes = await getCachedUser(undefined, true);

    if (userRes.success) {
      const data = {
        ...userRes.response.data.user,
        ...userRes.response.data.user_extended!,
        ...userRes.response.data.user_permissions!,
      };

      user = {
        avatar: data.avatar,
        id: data.id,
        username: data.username,
        view_progress: data.view_progress ?? [],
        permissions: data.permissions ?? [],
        libs: data.libs ?? [],
        dubber_team_member: data.dubber_team_member,
      };

      isServerAlive = true;
    } else {
      if (userRes.error.code && NoConnectionTypeErrorCodes.includes(userRes.error.code)) isServerAlive = false; // Handle server or user is offline 
      if (userRes.error.code && SessionTimeoutErrorCodes.includes(userRes.error.code)) isSessionExpired = true; // Handle user session timeout
    }
  }

  // Check API's health
  if (!authToken) {
    try {
      const res = await fetch(`${conf.variables.api_url}/healthcheck`);
      if (!res.ok) throw new Error('API is not healthy');

      isServerAlive = true;
    } catch (e) { /*  */ }
  }



  return <html lang="uk">
    <body className={`${fontManrope.variable} ${fontCG.variable}`}>
      {isServerAlive ? <StateProvider user={user} isSessionExpired={isSessionExpired}>
        <SkeletonTheme baseColor="#181818" highlightColor="#222">
          <NavigationWidget />

          {children}

          <Footer />



          <ToastContainer />
          <NotificationsContainer />
        </SkeletonTheme>
      </StateProvider> : <ErrorNoConnection />}
    </body>
  </html>;
}