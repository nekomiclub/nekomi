'use client';

import { FC, useEffect, useRef, useState } from 'react';
import MaterialCloseSmall from '@nekomi/icons/MaterialCloseSmall.js';
import { Modal } from '@nekomi/ui/shared/ui/Modal';
import { EmitDefaultNotification } from '@nekomi/ui/shared/ui/Notifications';
import { StyledButton } from '@nekomi/ui/shared/ui/StyledButton';
import { TextLG, TextXS } from '@nekomi/ui/shared/ui/StyledText';

import { isDevelopment } from '~/conf';
import { useAppSelector } from '~/shared/hooks/redux';
import { setter, setterFn, state } from '~/shared/utilities/utilities';



/** 
 * Navigation easter egg feature
 * 
 * @scss nk-navh-ee
 */
const NavigationEasterEggFeature: FC = (props) => {
  const { cps, registerClick } = useCps();
  const currentUser = useAppSelector(state => state.user);

  const modalId = 'nk-navh-eemodal';

  const isAvailable = useState(false);
  const isModalOpen = useState(false);
  const totalClicks = useState(0);
  const isClickedEnough = useState(false);
  const isFirstClick = useState(true);

  const videoRef = useRef<HTMLVideoElement>(null);



  function click() {
    if (!state(isAvailable)) return;
    if (state(isClickedEnough)) return;

    playSound('/assets/kitty.MP3');
    registerClick();
    setter(totalClicks, prev => prev + 1);

    if (state(isFirstClick)) {
      EmitDefaultNotification({ title: `SPAMM THE KITTYYY`, description: `That's the cutest thing I've ever seen in my life` });

      setter(isFirstClick, false);
    }
  }

  const closeModal = () => {
    const video = videoRef.current;
    video?.pause();

    setter(isModalOpen, false);
  };



  // Handle isAvailable
  useEffect(() => {
    if (!currentUser.id) return;
    setter(isAvailable, !localStorage.getItem('nk:spam_the_kitten') || isDevelopment);
  });

  // Bop the kitten
  useEffect(() => {
    if (state(totalClicks) > 20 && cps > 5 && !state(isClickedEnough)) {
      setter(isClickedEnough, true);
      playSound('/assets/kitty-bop.MP3');

      const el = document.createElement('div');
      el.className = 'nk-navh_blackout';
      document.body.appendChild(el);

      document.documentElement.requestFullscreen();

      const video = videoRef.current;

      if (video) {
        video.volume = .5;
        video.play();
        setter(isModalOpen, true);
      }

      setTimeout(() => {
        el.remove();
      }, 4900);

      localStorage.setItem('nk:spam_the_kitten', '1');
    }
  }, [cps, state(totalClicks), state(isClickedEnough)]);

  useEffect(() => {
    if (!state(isModalOpen)) closeModal();
  }, [state(isModalOpen)]);



  return <>
    {state(isAvailable) && <Modal
      id={modalId}
      className="nk-navh-ee-modal"
      isOpen={state(isModalOpen)}
      setIsOpen={setterFn(isModalOpen)}
      keep={!state(isFirstClick)}
    >
      <div className="nk-navh-ee-modal-header">
        <video src="https://cdn.nekomi.club/~default/header-easter-egg.mp4" className="nk-navh-ee-modal_video" controls={false} ref={videoRef} preload="auto" />
      </div>

      <TextLG text={`BAN WHOEVE- © caseoh`} bold />

      <div className="nk-navh-ee-modal-content">
        <StyledButton size="md" color="primary" disabled label={`OIIA OIIA`} className="nk-navh-ee-modal_button" />
        <TextXS text={`Система нагород поки відсутня. Кнопка нічого не робить ахахахахха`} color="var(--colors-dark-700)" />
      </div>

      {/* Close */}
      <StyledButton size="md" color="transparent" icon iconLeading={<MaterialCloseSmall />} className="nk-navh-ee-modal_close" onClick={closeModal} />
    </Modal>}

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