import { FC, useMemo } from 'react';

import cn from '#ui/shared/utilities/clsx.js';

import { IStyledImageProps, StyledImage } from '../StyledImage';
import { TextMD } from '../StyledText';





export interface IStyledAvatarProps extends Omit<IStyledImageProps, keyof Pick<IStyledImageProps, 'src' | 'hideFallback'>> {
  src: string | undefined
  name: string
}



const getInitial = (value: string) => Array.from(value.trim())[0]?.toLocaleUpperCase() ?? '?';



/**
 * Styled avatar
 * 
 * @scss nkb-avatar
 * @storybook ui/avatar
 */
const StyledAvatar: FC<IStyledAvatarProps> = ({
  src,
  name,
  className,
  width,
  height,
  alt,
  borderRadius = 512,
  ...imageProps // alt, loading, priority, etc.
}) => {
  const initial = useMemo(() => getInitial(name), [name]);



  return <div className={cn(`nkb-avatar`, className)} style={{ width, height, borderRadius }}>
    <TextMD text={initial} bold color="var(--colors-text-muted)" aria-hidden className="nkb-avatar_initials" />
    {src && <StyledImage {...imageProps} {...{ src, borderRadius, width, height }} alt={name} className="nkb-avatar_image" hideFallback />}
  </div>;
};

export default StyledAvatar;