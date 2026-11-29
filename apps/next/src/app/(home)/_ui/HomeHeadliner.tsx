'use client';

import { FC, useEffect, useState } from 'react';
import MaterialPlayArrow from '@nekomi/icons/MaterialPlayArrow.js';
import MaterialStarHalf from '@nekomi/icons/MaterialStarHalf.js';
import { EditListsAnimeFeature } from '@nekomi/ui/features/EditListsAnime';
import { StyledButton } from '@nekomi/ui/shared/ui/StyledButton';
import { StyledImage } from '@nekomi/ui/shared/ui/StyledImage';
import { Text2XL, TextLG, TextMD, TextSM } from '@nekomi/ui/shared/ui/StyledText';
import gsap from 'gsap';
import Link from 'next/link';

import Routes from '~/routes';
import { IcoNekomiLogoWhite } from '~/shared/components/Icons';
import { FeedHydrated } from '~/shared/lib/api/routes/@generated.schema';
import cn from '~/shared/utilities/classnames';
import { filterStrings, setter, state } from '~/shared/utilities/utilities';



type IProps = {
  feed: FeedHydrated[]
}



/** 
 * Home headliner section
 * 
 * @scss nk-hr
 */
const HomeHeadlinerSection: FC<IProps> = (props) => {
  const feedIndex = useState(0);

  const hero = props.feed[state(feedIndex)];



  function setFeedIndex(index: number) {
    if (index < 0) index = 0;
    if (index > props.feed.length - 1) index = props.feed.length - 1;

    const images = document.querySelectorAll('.nk-hr-backdrop_image');

    const duration = .4;

    gsap.to(images, {
      scale: 1.3,
      opacity: 0,
      filter: 'blur(32px)',
      duration: duration,
    });

    setTimeout(() => {
      setter(feedIndex, index);
    }, duration * 1000);

    setTimeout(() => {
      gsap.to(images, {
        scale: 1,
        opacity: 1,
        filter: 'blur(0px)',
        duration: duration
      });
    }, duration * 1000 + 1);
  };



  // Handle auto slide change
  useEffect(() => {
    const timeout = setTimeout(() => {
      setFeedIndex(state(feedIndex) + 1);
    }, 15000);

    return () => {
      clearTimeout(timeout);
    };
  }, [state(feedIndex)]);



  return <section className="nk-wrapper nk-hr-wrapper">
    <div className="nk-hr">
      {/* Backdrop */}
      <div className="nk-hr-backdrop">
        <IcoNekomiLogoWhite width={128} height={128} className="nk-hr-backdrop_logo" />

        {/* Cover */}
        <StyledImage src={hero.cover} width="100%" height="100%" className="nk-hr-backdrop_image nk-hr-backdrop_cover" />

        {/* Poster */}
        <StyledImage src={hero.poster} width="100%" height="100%" className="nk-hr-backdrop_image nk-hr-backdrop_poster" />
      </div>

      {/* Content */}
      <div className="nk-hr-content-wrapper">
        {/* About */}
        <div className="nk-hr-content">
          {/* Main */}
          <div className="nk-hr-content-main">
            {/* Logo */}
            {hero.logo && <img src={hero.logo} width="256px" height="210px" className="nk-hr-content_logo" />}

            {/* Article */}
            <article className="nk-hr-article">
              {/* Overview */}
              <div className="nk-hr-article-overview">
                <Text2XL text={hero.title} lineClamp={1} bold />

                {/* Details */}
                <div className="nk-hr-article-details">
                  {/* Score */}
                  <div className="nk-hr-article-score">
                    <MaterialStarHalf size={24} fill="var(--colors-brand-500)" />
                    <TextMD text={8.72} bold color="var(--colors-brand-500)" />
                  </div>

                  <TextSM text={filterStrings(hero.episodes_total && `${hero.episodes_total} серій`, hero.type, hero.genres.slice(0, 3).join(', ')).join(' • ')} color="var(--colors-text-secondary)" />
                </div>

                {/* Synopsys */}
                {hero.synopsis && <TextSM text={hero.synopsis} lineClamp={2} color="var(--colors-text-secondary)" />}
              </div>

              {/* Actions */}
              <div className="nk-hr-article-actions">
                <Link href={Routes.anime.path({ query: hero.slug })} className="nk-hr-article-actions_play-wrapper">
                  <StyledButton as="div" size="md" color="primary" label={`Дивитись`} className="nk-hr-article-actions_action nk-hr-article-actions_play" iconLeading={<MaterialPlayArrow />} />
                </Link>

                <EditListsAnimeFeature animeId={hero.id} className="nk-hr-article-actions_action nk-hr-article-actions_lists" triggerSize="md" />
              </div>
            </article>
          </div>

          {/* Tabs */}
          <div className="nk-hr-content-tabs">
            {props.feed.map((_, i) => {
              return <button className={cn(`nk-hr-content_tab nk-hr-content_tab--${i}`, state(feedIndex) === i && 'nk-hr-content_tab--active')} onClick={() => setFeedIndex(i)} key={`nk-hr-content_tab--${i}`}></button>;
            })}
          </div>
        </div>

        {/* Screenshots */}
        {hero.screenshots.length > 0 && <div className="nk-hr-screenshots">
          <TextLG text={`Кадри`} bold />

          <div className="nk-hr-screenshots-grid">
            {hero.screenshots[0] && <StyledImage src={hero.screenshots[0]} width={256} height={'auto'} className="nk-hr-screenshots_item" borderRadius={`var(--radius-radius-025)`} />}
            {hero.screenshots[1] && <StyledImage src={hero.screenshots[1]} width={256} height={'auto'} className="nk-hr-screenshots_item" borderRadius={`var(--radius-radius-025)`} />}
          </div>
        </div>}
      </div>
    </div>
  </section>;
};

export default HomeHeadlinerSection;