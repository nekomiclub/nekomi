'use client';

import { useCallback, useEffect, useState } from 'react';
import { UseEmblaCarouselType } from 'embla-carousel-react';

import { setter, state } from '../utilities/utilities';



const useEmbla = (api: UseEmblaCarouselType[1]) => {
  const canPrev = useState(true);
  const canNext = useState(true);



  const sync = useCallback((api: UseEmblaCarouselType[1]) => {
    setter(canPrev, Boolean(api?.canScrollPrev()));
    setter(canNext, Boolean(api?.canScrollNext()));
  }, []);

  const slidePrev = () => api?.scrollPrev();
  const slideNext = () => api?.scrollNext();



  useEffect(() => {
    if (!api) return;

    sync(api);

    api
      .on('select', sync)
      .on('reInit', sync);

    return () => {
      api
        .off('select', sync)
        .off('reInit', sync);
    };
  }, [api, sync]);



  return {
    canPrev: state(canPrev),
    canNext: state(canNext),
    slidePrev,
    slideNext,
  };
};



export default useEmbla;