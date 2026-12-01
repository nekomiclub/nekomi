'use client';

import { FC, ReactNode, useEffect, useState } from 'react';
import { ProgressProvider as BProgress } from '@bprogress/next/app';
import MaterialAutoDelete from '@nekomi/icons/MaterialAutoDelete.js';
import MaterialBookmarkAdded from '@nekomi/icons/MaterialBookmarkAdded.js';
import MaterialFavorite from '@nekomi/icons/MaterialFavorite.js';
import MaterialStack from '@nekomi/icons/MaterialStack.js';
import MaterialVisibility from '@nekomi/icons/MaterialVisibility.js';
import { IStoreUserList, UIStoreContext } from '@nekomi/ui/shared/types/ui-store-context.js';
import { ModalLayer } from '@nekomi/ui/shared/ui/Modal';
import { EmitErrorNotification, EmitWarningNotification, NotificationsContainer } from '@nekomi/ui/shared/ui/Notifications';
import chalk from 'chalk';
import { Provider } from 'react-redux';
import { ToastContainer } from 'react-toastify';

import { ReportModal } from '~/shared/components/Report';
import API from '~/shared/lib/api';
import { USER_LIB_TYPE_ENUM } from '~/shared/lib/api/api-types';
import { InvokeClientLogout } from '~/shared/lib/auth-lib';
import { IUserState } from '~/shared/store/reducers/userSlice';
import { setupStore } from '~/shared/store/store';
import { UserListNameMap } from '~/shared/types/constants';
import env from '~/shared/utilities/get-env';
import { HandleClientNormalizedError } from '~/shared/utilities/handle-normalized-errors';
import { setter, state } from '~/shared/utilities/utilities';



interface IProps {
  children: ReactNode | ReactNode[]
  isSessionExpired: boolean

  user?: IUserState
}



const UserListIconMap: Record<USER_LIB_TYPE_ENUM, ReactNode> = {
  [USER_LIB_TYPE_ENUM.favorite]: <MaterialFavorite />,
  [USER_LIB_TYPE_ENUM.watching]: <MaterialVisibility />,
  [USER_LIB_TYPE_ENUM.watched]: <MaterialBookmarkAdded />,
  [USER_LIB_TYPE_ENUM.plans]: <MaterialStack />,
  [USER_LIB_TYPE_ENUM.delayed]: <MaterialAutoDelete />,
};



/** Root layout CSR components provider */
const CSRProvider: FC<IProps> = ({ children, user, isSessionExpired }) => {
  const userLists = useState<IStoreUserList[]>(user?.libs.map(el => ({
    id: el.id,
    name: UserListNameMap[el.type],
    icon: UserListIconMap[el.type],
    anime_ids: el.anime_ids,
  })) ?? []);

  async function toggle_user_list_anime(list_id: string, anime_id: string) {
    if (!user) return EmitErrorNotification({ title: 'Methon is not allowed', description: 'toggle_user_list_anime' });

    const list = state(userLists).find(el => el.id === list_id);
    if (!list) return;

    if (list.anime_ids.includes(anime_id)) {
      // Remove from the list
      list.anime_ids = list.anime_ids.filter(el => el !== anime_id);

      API.User.patchUserById({
        params: {
          id: user.id,
        },
        body: {
          remove_lib_anime: {
            lib_id: list_id,
            anime_id
          }
        }
      }).catch(e => HandleClientNormalizedError(e));
    } else {
      // Append in the list
      list.anime_ids.push(anime_id);

      API.User.patchUserById({
        params: {
          id: user.id,
        },
        body: {
          add_lib_anime: {
            lib_id: list_id,
            anime_id
          }
        }
      }).catch(e => HandleClientNormalizedError(e));
    }

    setter(userLists, prev => {
      return prev.map(el => el.id === list_id ? list : el);
    });
  }



  // Console log build info
  useEffect(() => {
    console.log(chalk.white(`☉ Application: @nekomi/next`));
    console.log(`${chalk.gray(`☉ Environment:`)} ${chalk.bgHex('#53a231').hex('#fff')(` ${process.env.NODE_ENV} `)}`);
    console.log(chalk.blue(`☉ Version: ${env.NEXT_PUBLIC_APP_VERSION ?? 'unknown'}`));
    console.log(chalk.magenta(`☉ Commit hash: ${env.NEXT_PUBLIC_GIT_SHA ?? 'unknown'}`));
  }, []);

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
      <UIStoreContext.Provider value={{
        is_authorized: Boolean(user),
        user_lists: state(userLists),
        toggle_user_list_anime
      }}>
        <ModalLayer>
          <ReportModal />

          {children}
        </ModalLayer>
      </UIStoreContext.Provider>
    </BProgress>



    <ToastContainer />
    <NotificationsContainer />
  </Provider>;
};

export default CSRProvider;