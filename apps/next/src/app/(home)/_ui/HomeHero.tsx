'use client';

import { FC, useEffect, useState } from 'react';
import { StyledButton } from '@nekomi/ui/shared/ui/StyledButton';
import { Text2XL, TextMD, TextSM } from '@nekomi/ui/shared/ui/StyledText';

import StyledImage from '~/shared/components/styled/StyledImage';
import { FeedHydrated } from '~/shared/lib/api/routes/@generated.schema';
import cn from '~/shared/utilities/classnames';
import { filterStrings, setter, state } from '~/shared/utilities/utilities';



type IProps = {
  feed: FeedHydrated[]
}



/** 
 * Home hero
 * 
 * @scss nk-hr
 */
const HomeHero: FC<IProps> = (props) => {
  const feedIndex = useState(0);

  const hero = props.feed[state(feedIndex)];



  const setFeedIndex = (index: number) => setter(feedIndex, index);



  useEffect(() => {
    setInterval(() => {
      setter(feedIndex, prev => {
        if (prev + 1 > props.feed.length - 1) return 0;

        return prev + 1;
      });
    }, 15000);
  }, []);



  return <section className="nk-wrapper nk-hr-wrapper">
    <div className="nk-hr">
      {/* Backdrop */}
      <div className="nk-hr-backdrop">
        {/* Cover */}
        <StyledImage src={hero.cover} width="100%" height="100%" className="nk-hr-backdrop_cover" />

        {/* Poster */}
        <StyledImage src={hero.poster} width="100%" height="100%" className="nk-hr-backdrop_poster" />
      </div>

      {/* Content */}
      <div className="nk-hr-content-wrapper">
        {/* About */}
        <div className="nk-hr-content">
          {/* Main */}
          <div className="nk-hr-content-main">
            {/* Logo */}
            {/* <StyledImage src="asassa" width="256px" height="210px" /> */}

            {/* Article */}
            <article className="nk-hr-article">
              {/* Overview */}
              <div className="nk-hr-article-overview">
                <Text2XL text={hero.title} lineClamp={1} bold />

                {/* Details */}
                <div className="nk-hr-article-details">
                  {/* Score */}
                  <div className="nk-hr-article-score">
                    <TextMD text={8.72} bold color="var(--colors-brand-500)" />
                  </div>

                  <TextSM text={filterStrings('{{episodes}}', '{{type}}', '{{genres}}').join(' • ')} color="var(--colors-text-secondary)" />
                </div>

                {/* Synopsys */}
                {hero.synopsis && <TextSM text={`{{synopsis}}`} lineClamp={2} color="var(--colors-text-secondary)" />}
                {/* {hero.synopsis && <TextSM text={hero.synopsis} lineClamp={2} color="var(--colors-text-secondary)" />} */}
              </div>

              {/* Actions */}
              <div className="nk-hr-article-actions">
                <StyledButton size="md" color="primary" label={`Дивитись`} className="nk-hr-article-actions_play" />
                <StyledButton size="md" color="secondary" label={`{{В СПИСКАХ}}`} className="nk-hr-article-actions_lists" />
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
        <div className="nk-hr-screenshots">

        </div>
      </div>
    </div>
  </section>;
};

export default HomeHero;