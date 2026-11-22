'use client';

import { FC, memo, useEffect, useRef, useState } from 'react';
import MaterialBrokenImage from '@nekomi/icons/MaterialBrokenImage.js';
import Skeleton from 'react-loading-skeleton';

import cn from '#ui/shared/utilities/clsx.js';




export type StyledImageStatusType = 'loading' | 'loaded' | 'error';

export type IStyledImageProps = {
  src: string | undefined
  width: string | number
  height: string | number

  className?: string
  hideFallback?: boolean
  borderRadius?: string | number
  priority?: boolean

  /** @default "lazy" */
  loading?: 'lazy' | 'eager'

  /** @default "..." */
  alt?: string
}



/**
 * Styled image
 * 
 * @scss nkb-image
 * @storybook ui/image
 */
const StyledImage: FC<IStyledImageProps> = (props) => {
  const imgRef = useRef<HTMLImageElement>(null);
  const [status, setStatus] = useState<StyledImageStatusType>(props.src ? 'loading' : 'error');

  const isLoaded = status === 'loaded';
  const isErrored = status === 'error';



  // Sync state when src changes, and catch images that finished before hydration
  useEffect(() => {
    if (!props.src) return setStatus('error');

    const img = imgRef.current;
    if (img?.complete) setStatus(img.naturalWidth > 0 ? 'loaded' : 'error');
    else setStatus('loading');
  }, [props.src]);



  return <div className={cn('nkb-image-wrapper', props.className)} style={{
    width: props.width,
    height: props.height,
    borderRadius: props.borderRadius
  }}>
    {/* Fallback */}
    {!props.hideFallback && (
      <div className={cn('nkb-image-error', !isErrored && 'nkb-image--hide')}>
        <MaterialBrokenImage className="nkb-image-error_icon" color="var(--colors-text-muted)" />
      </div>
    )}

    {/* Loading */}
    <Skeleton
      width="100%"
      height="100%"
      className="nkb-image-skeleton"
      containerClassName={cn('nkb-image-skeleton', status !== 'loading' && 'nkb-image--hide')}
    />

    {/* Image */}
    {props.src && !isErrored && (
      <img
        key={props.src}
        ref={imgRef}
        src={props.src}
        alt={props.alt ?? '...'}
        width={typeof props.width === 'number' ? props.width : '100%'}
        height={typeof props.height === 'number' ? props.height : '100%'}
        loading={props.priority ? 'eager' : props.loading}
        fetchPriority={props.priority ? 'high' : undefined}
        decoding="async"
        onLoad={() => setStatus('loaded')}
        onError={() => setStatus('error')}
        className={cn('nkb-image', !isLoaded && 'nkb-image--hide')}
      />
    )}
  </div>;
};

export default memo(StyledImage);