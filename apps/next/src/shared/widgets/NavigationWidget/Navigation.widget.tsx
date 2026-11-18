'use client';

import { FC, useLayoutEffect, useState } from 'react';
import { useRouter } from '@bprogress/next';
import { getAuth, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import Link from 'next/link';

import { firebaseApp } from '~/conf';
import { HandleClientError } from '~/shared/components/Errors';
import { IcoNekomiLogoWhite } from '~/shared/components/Icons';
import StyledAvatar from '~/shared/components/styled/StyledAvatar';
import StyledButton from '~/shared/components/styled/StyledButton';
import StyledIcon from '~/shared/components/styled/StyledIcon';
import { StyledS } from '~/shared/components/styled/StyledText';
import { useAppSelector } from '~/shared/hooks/redux';
import { InvokeGoogleSignin } from '~/shared/lib/auth-lib';
import cn from '~/shared/utilities/classnames';
import { HandleClientNormalizedError } from '~/shared/utilities/handle-normalized-errors';
import { setter, state } from '~/shared/utilities/utilities';

import NavigationEasterEggFeature from './NavigationEasterEgg.feature';



type IProps = {

}



/** @scss nkw-nav */
const NavigationWidget: FC<IProps> = (props) => {
  const isScrolled = useState(false);



  useLayoutEffect(() => {
    const update = () => setter(isScrolled, window.scrollY > 32);

    update();

    window.addEventListener('scroll', update, { passive: true });
  }, []);



  return <>
    <header className={cn(`nkw-nav-header`, state(isScrolled) && 'nkw-nav-header--scrolled')}>
      <div className={cn(`nkw-nav-header-content`, state(isScrolled) && 'nkw-nav-header-content--scrolled')}>
        <Link href={'/'}>
          <IcoNekomiLogoWhite width={32} height={32} />
        </Link>

        {/* Searchbar */}
        <button className="nkw-nav-header-search nku-squish">
          <StyledIcon icon="Search" size={20} color="var(--colors-text-muted)" />

          <StyledS text={`Пошук ...`} className="nkw-nav-header-search_title" />
        </button>

        <div className="nkw-nav-header-user">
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
  const user = useAppSelector(state => state.user);

  return user.id && <>
    <StyledAvatar avatar={user.avatar} initials={user.username} width="32px" height="32px" borderRadius={2} />
  </>;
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
      HandleClientError(e);
    } finally {
      setter(isAuthenticating, false);
    }
  }



  return !user.id && <StyledButton color="primary" text="Увійти" iconTrailing="Login" onClick={signin} />;
};