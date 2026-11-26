'use client';

import { FC, useEffect, useId, useLayoutEffect, useState } from 'react';
import { Menu } from '@base-ui/react';
import { useRouter } from '@bprogress/next';
import MaterialAccountCircle from '@nekomi/icons/MaterialAccountCircle.js';
import MaterialCollectionsBookmark from '@nekomi/icons/MaterialCollectionsBookmark.js';
import MaterialLogin from '@nekomi/icons/MaterialLogin.js';
import MaterialLogout from '@nekomi/icons/MaterialLogout.js';
import MaterialSearch from '@nekomi/icons/MaterialSearch.js';
import MaterialSettings from '@nekomi/icons/MaterialSettings.js';
import { ModalButton } from '@nekomi/ui/shared/ui/Modal';
import { EmitErrorNotification } from '@nekomi/ui/shared/ui/Notifications';
import { StyledAvatar } from '@nekomi/ui/shared/ui/StyledAvatar';
import { StyledButton } from '@nekomi/ui/shared/ui/StyledButton';
import { TextSM } from '@nekomi/ui/shared/ui/StyledText';
import { getAuth, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { firebaseApp } from '~/conf';
import Routes from '~/routes';
import { IcoNekomiLogoWhite } from '~/shared/components/Icons';
import { useAppDispatch, useAppSelector } from '~/shared/hooks/redux';
import { InvokeClientLogout, InvokeGoogleSignin } from '~/shared/lib/auth-lib';
import userSlice, { userStateDefault } from '~/shared/store/reducers/userSlice';
import cn from '~/shared/utilities/classnames';
import { HandleClientNormalizedError } from '~/shared/utilities/handle-normalized-errors';
import { setter, state } from '~/shared/utilities/utilities';

import NavigationEasterEggFeature from './NavigationEasterEgg.feature';
import NavigationSearchModal from './NavigationSearchModal';



type IProps = {

}



/** @scss nkw-nav */
const NavigationWidget: FC<IProps> = (props) => {
  const isScrolled = useState(false);

  const searchModalId = useId();



  useLayoutEffect(() => {
    const update = () => setter(isScrolled, window.scrollY > 32);

    update();

    window.addEventListener('scroll', update, { passive: true });
  }, []);



  return <>
    <NavigationSearchModal modalId={searchModalId} />

    <header className={cn(`nkw-navh`, state(isScrolled) && 'nkw-navh--scrolled')}>
      <div className={cn(`nkw-navh-content`, state(isScrolled) && 'nkw-navh-content--scrolled')}>
        <Link href={'/'} className="nkw-navh_logo">
          <IcoNekomiLogoWhite width={32} height={32} />
        </Link>

        {/* Searchbar */}
        <ModalButton popupId={searchModalId} className="nkw-navh-search nku-squish">
          <MaterialSearch size={20} color="var(--colors-text-muted)" />

          <TextSM text={`Пошук ...`} className="nkw-navh-search_title" />
        </ModalButton>

        <div className="nkw-navh-user">
          {/* Easter egg */}
          <NavigationEasterEggFeature />

          {/* User */}
          <HeaderUserAuthorized />
          <HeaderUserUnauthorized />
        </div>
      </div>
    </header>
  </>;
};

export default NavigationWidget;



const HeaderUserAuthorized: FC = () => {
  const router = useRouter();
  const pathname = usePathname();

  const user = useAppSelector(state => state.user);
  const dispatch = useAppDispatch();

  const isOpen = useState(false);



  async function logout() {
    try {
      dispatch(userSlice.actions.reducer(userStateDefault));
      setter(isOpen, false);

      await InvokeClientLogout();

      router.refresh();
    } catch (e) {
      console.error(e);

      EmitErrorNotification({ title: 'Щось пішло не так ...' });
    }
  }



  useEffect(() => {
    setter(isOpen, false);
  }, [pathname]);



  return user.id && <Menu.Root open={state(isOpen)} onOpenChange={v => setter(isOpen, v)}>
    <Menu.Trigger>
      <StyledAvatar src={user.avatar} name={user.username} width="32px" height="32px" borderRadius={2} />
    </Menu.Trigger>

    <Menu.Portal>
      <Menu.Positioner sideOffset={16} align="start" className={`nkw-navh-menu_positioner`}>
        <Menu.Popup className={`nkw-navh-menu`}>
          <Link href={Routes.user.path({ username: user.username })}>
            <StyledButton as="div" size="sm" color="default" className="nkw-navh-menu_item nkw-navh-menu-profile">
              <img src={user.avatar} alt="..." className="nkw-navh-menu-profile_avatar" />
              <div className="nkw-navh-menu-profile_backdrop"></div>

              <MaterialAccountCircle size={14} color="var(--colors-text)" />
              <TextSM text={`Профіль`} bold />
            </StyledButton>
          </Link>

          <Link href={Routes.user.path({ username: user.username })}>
            <StyledButton as="div" size="sm" color="default" label={'Списки'} iconLeading={<MaterialCollectionsBookmark />} className="nkw-navh-menu_item" />
          </Link>
          <Link href={Routes.user_settings.path({ username: user.username })}>
            <StyledButton as="div" size="sm" color="default" label={'Налаштування'} iconLeading={<MaterialSettings />} className="nkw-navh-menu_item" />
          </Link>

          <StyledButton size="sm" color="default" label={'Вийти'} iconLeading={<MaterialLogout />} className="nkw-navh-menu_item nkw-navh-menu_logout" onClick={logout} />
        </Menu.Popup>
      </Menu.Positioner>
    </Menu.Portal>
  </Menu.Root>;
};



const HeaderUserUnauthorized: FC = () => {
  const user = useAppSelector(state => state.user);
  const router = useRouter();

  const isAuthenticating = useState(false);



  async function signin() {
    if (state(isAuthenticating)) return;

    setter(isAuthenticating, true);

    const auth = getAuth(firebaseApp);

    try {
      const data = await signInWithPopup(auth, new GoogleAuthProvider());

      if ('accessToken' in data.user) {
        const token = data.user.accessToken as string;
        const signinRes = await InvokeGoogleSignin(token);
        if (!signinRes.success) return HandleClientNormalizedError(signinRes.error);

        router.refresh();
      } else throw new Error('No access token in provider data');
    } catch (e) {
      console.error(e);

      EmitErrorNotification({ title: 'Щось пішло не так ...' });
    } finally {
      setter(isAuthenticating, false);
    }
  }



  return !user.id && <StyledButton size="sm" color="primary" label="Увійти" iconTrailing={<MaterialLogin />} onClick={signin} />;
};