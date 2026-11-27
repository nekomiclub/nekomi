import { FC } from 'react';
import Link from 'next/link';
import Skeleton from 'react-loading-skeleton';

import { StyledImage } from '#ui/shared/ui/StyledImage';
import { TextMD, TextSM } from '#ui/shared/ui/StyledText';
import cn from '#ui/shared/utilities/clsx.js';



export type AnimeItemMinifiedDataType = {
  poster_url: string
  title: string
  summary: string
  href: string
}

export type IAnimeItemMinifiedProps = {
  className?: string
} & AnimeItemMinifiedDataType



/** 
 * Anime item minified
 * 
 * @scss nkf-am
 * @storybook Features/AnimeItemMinified
 */
const AnimeItemMinified: FC<IAnimeItemMinifiedProps> = (props) => {
  return <Link href={props.href} className={cn(`nkf-am`, props.className)}>
    <StyledImage src={props.poster_url} width={'auto'} height={100} className="nkf-am_poster" />

    {/* Article */}
    <article className="nkf-am-article">
      {/* Backdrop */}
      <div className="nkf-am-article-backdrop">
        <StyledImage src={props.poster_url} width={'100%'} height={'100%'} />
      </div>

      <TextMD text={props.title} title={props.title} bold lineClamp={2} />

      <TextSM text={props.summary} color="var(--colors-text-secondary)" />
    </article>
  </Link>;
};

export default AnimeItemMinified;



export const AnimeItemMinifiedPlaceholder: FC = () => {
  return <Skeleton className="nkf-am" />;
};