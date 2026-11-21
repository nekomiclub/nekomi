'use client';

import { FC, useEffect, useRef, useState } from 'react';

import { isProduction } from '~/conf';
import { NotifySuccess } from '~/shared/components/nofity/NotifyStatus';
import { setter, state } from '~/shared/utilities/utilities';



const NavigationEasterEggFeature: FC = (props) => {
  const { cps, registerClick } = useCps();

  const totalClicks = useState(0);
  const isClickedEnough = useState(false);
  const isFirstClick = useState(true);



  function click() {
    if (isProduction && localStorage.getItem('nk:spam_the_kitten')) return;
    if (state(isClickedEnough)) return;

    playSound('/assets/kitty.MP3');
    registerClick();
    setter(totalClicks, prev => prev + 1);

    if (state(isFirstClick)) {
      NotifySuccess({ title: '@nekomi', message: 'SPAM THE KITTEN' });

      setter(isFirstClick, false);
    }
  }



  // Bop the kitten
  useEffect(() => {
    if (state(totalClicks) > 20 && cps > 5 && !state(isClickedEnough)) {
      setter(isClickedEnough, true);
      playSound('/assets/kitty-bop.MP3');
      // TODO: Emit modal

      document.documentElement.requestFullscreen();
      document.documentElement.classList.add('nkw-navh_blackout');

      setTimeout(() => {
        document.documentElement.classList.remove('nkw-navh_blackout');
      }, 4900);

      localStorage.setItem('nk:spam_the_kitten', '1');
    }
  }, [cps, state(totalClicks), state(isClickedEnough)]);



  return <>
    <img src="/assets/header-sonic.gif" alt="Sonic" width={24} height={26} onClick={state(isClickedEnough) ? undefined : click} />
  </>;
};

export default NavigationEasterEggFeature;



function playSound(src: string) {
  const audio = document.createElement('audio');
  audio.src = src;
  audio.preload = 'auto';

  const cleanup = () => audio.remove();
  audio.addEventListener('ended', cleanup, { once: true });
  audio.addEventListener('error', cleanup, { once: true });

  document.body.appendChild(audio);

  audio.play().catch(cleanup); // play() returns a promise and can reject
}



function useCps(windowMs = 1000) {
  const clicks = useRef<number[]>([]);
  const [cps, setCps] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      const now = performance.now();
      clicks.current = clicks.current.filter((t) => now - t <= windowMs);
      setCps(clicks.current.length / (windowMs / 1000));
    }, 100);
    return () => clearInterval(id);
  }, [windowMs]);

  const registerClick = () => {
    clicks.current.push(performance.now());
  };

  return { cps, registerClick };
}