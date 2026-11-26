'use client';

import { FC, ReactNode, useEffect } from 'react';
import { ProgressProvider as BProgress } from '@bprogress/next/app';
import { ModalLayer } from '@nekomi/ui/shared/ui/Modal';
import { EmitWarningNotification, NotificationsContainer } from '@nekomi/ui/shared/ui/Notifications';
import { Provider } from 'react-redux';
import { ToastContainer } from 'react-toastify';

import { ReportModal } from '~/shared/components/Report';
import { InvokeClientLogout } from '~/shared/lib/auth-lib';
import { IUserState } from '~/shared/store/reducers/userSlice';
import { setupStore } from '~/shared/store/store';
import { HandleClientNormalizedError } from '~/shared/utilities/handle-normalized-errors';



interface IProps {
  children: ReactNode | ReactNode[]
  isSessionExpired: boolean

  user?: IUserState
}



/** Root layout CSR components provider */
const CSRProvider: FC<IProps> = ({ children, user, isSessionExpired }) => {
  // Handle user authorization
  useEffect(() => {
    // Logout if session expire
    if (isSessionExpired) {
      (async function () {
        EmitWarningNotification({ title: 'Термін дії вашої авторизації сплинув' });

        const logoutRes = await InvokeClientLogout();
        if (!logoutRes.success) return HandleClientNormalizedError(logoutRes.error);
      })();
    }
  }, []);



  return <Provider store={setupStore({ preloadedState: { user } })}>
    <BProgress
      height="2px"
      color="linear-gradient(90deg, #FF416C 0%, #FF4B2B 100%)"
      options={{ showSpinner: false }}
      shallowRouting
    >
      <ModalLayer>
        <ReportModal />

        {children}
      </ModalLayer>
    </BProgress>



    <ToastContainer />
    <NotificationsContainer />
  </Provider>;
};

export default CSRProvider;