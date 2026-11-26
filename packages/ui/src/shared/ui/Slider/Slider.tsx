'use client';

import { Children, FC, ReactNode, useId } from 'react';
import { EmblaViewportRefType } from 'embla-carousel-react';

import cn from '#ui/shared/utilities/clsx.js';



export type ISliderProps = {
  children: ReactNode
  emblaRef: EmblaViewportRefType

  gap?: number
  slidesPerView?: 'auto' | number

  /** Min slide width. @requires slidesPerView: "auto" */
  min?: number

  /** Max slide width. @requires slidesPerView: "auto" */
  max?: number

  /** Media queries for breakpoints */
  breakpoints?: Breakpoints

  className?: string
}



const Slider: FC<ISliderProps> = ({ children, emblaRef, ...props }) => {
  const id = useId();

  const scope = `[data-slider="${id}"]`;



  return <div className={cn(`embla nkb-slider`, props.className)} data-slider={id} style={{
    '--slides-per-view': props.slidesPerView ?? 1,
    '--slide-spacing': props.gap ?? 8,
    containerType: props.slidesPerView === 'auto' ? 'inline-size' : undefined,
    containerName: props.slidesPerView === 'auto' ? `s${id}` : undefined,
    ...(props.max && { ['--slide-max' as string]: `${props.max}px` }),
  } as React.CSSProperties}>
    {props.slidesPerView === 'auto' && <style>{autoSlidesPerViewCss({
      selector: `${scope} .embla__viewport`,
      property: '--slides-per-view',
      container: `s${id}`,
      min: props.min ?? 200,
      max: props.max,
      count: Children.count(children),
      gap: props.gap ?? 8,
    })}</style>}

    {props.slidesPerView !== 'auto' && props.breakpoints && <style>{breakpointsToCss(props.breakpoints, {
      selector: scope,
      property: '--slides-per-view'
    })}</style>}

    <div className="embla__viewport nkb-slider-viewport" ref={emblaRef}>
      <div className="embla__container nkb-slider-container">
        {Children.map(children, (el, i) => {
          return <div className="embla__slide nkb-slider-slide" key={`embla-${id}_slide--${i}`}>
            {el}
          </div>;
        })}
      </div>
    </div>
  </div>;
};

export default Slider;



export type Breakpoints = Record<number, number | string>;

type Options = {
  selector: string
  property: string
  direction?: 'max' | 'min'
};

function breakpointsToCss(
  breakpoints: Breakpoints,
  { selector, property, direction = 'max' }: Options,
): string {
  const entries = Object.entries(breakpoints)
    .map(([width, value]) => [Number(width), value] as const)
    .filter(([width]) => Number.isFinite(width));

  // Later rules win in the cascade, so order matters:
  // max-width: largest first, so smaller screens override larger ones
  // min-width: smallest first, so larger screens override smaller ones
  entries.sort(([a], [b]) => (direction === 'max' ? b - a : a - b));

  return entries
    .map(
      ([width, value]) =>
        `@media (${direction}-width: ${width}px){${selector}{${property}:${value}!important}}`,
    )
    .join('');
}



type AutoOptions = {
  /** Element INSIDE the container that receives the variable (not the container itself) */
  selector: string;
  /** Container name, must match `container-name` in CSS */
  container: string;
  /** Min slide content width, px */
  min: number;
  /** Max slide content width, px. If set, slides-per-view keeps growing (even past `count`) so slides never exceed it */
  max?: number;
  /** Gap between slides, px */
  gap?: number;
  /** Total slide count: limits rules when no `max` is set */
  count: number;
  /** Widest container width to generate rules for when `max` is set, px */
  maxContainer?: number;
  property?: string;
};

function autoSlidesPerViewCss({
  selector,
  container,
  min,
  max,
  gap = 0,
  count,
  maxContainer = 2560,
  property = '--slides-per-view',
}: AutoOptions): string {
  const rules = [`${selector}{${property}:1}`];

  // Without max: no point going beyond the slide count.
  // With max: go as far as needed so slides fit under max up to maxContainer.
  const limit =
    max === undefined
      ? count
      : Math.max(count, Math.ceil((maxContainer + gap) / (max + gap)));

  for (let n = 2; n <= limit; n++) {
    // n slides fit at min width when: n * min + (n - 1) * gap <= container width
    const fitMin = n * min + (n - 1) * gap;

    // (n - 1) slides at max width fill: (n - 1) * max + (n - 2) * gap.
    // Past that, we need n slides to keep each one <= max.
    const needForMax =
      max === undefined ? 0 : (n - 1) * max + (n - 2) * gap;

    const width = Math.max(fitMin, needForMax);

    rules.push(
      `@container ${container} (min-width:${width}px){${selector}{${property}:${n}!important}}`,
    );
  }

  return rules.join('');
}