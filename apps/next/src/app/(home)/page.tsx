import './styles.scss';

import { StyledButton } from '@nekomi/ui/shared/ui/StyledButton';
import { StyledImage } from '@nekomi/ui/shared/ui/StyledImage';
import { TextLG, TextSM } from '@nekomi/ui/shared/ui/StyledText';
import { Text4XL } from '@nekomi/ui/shared/ui/StyledText/StyledText.jsx';
import { AnimeItemSliderWidget } from '@nekomi/ui/widgets/AnimeItemSlider';
import Link from 'next/link';

import conf from '~/conf';
import { IcoSocialGithub, IcoSocialTelegram } from '~/shared/components/Icons';
import API from '~/shared/lib/api';
import DTS from '~/shared/utilities/DTS';
import { HandleServerNormalizedError } from '~/shared/utilities/handle-normalized-errors';
import siteMetadata from '~/shared/utilities/site-metadata';
import { getUTC } from '~/shared/utilities/utilities';

import HomeHeadlinerSection from './_ui/HomeHeadliner';
import HomeScheduleSection from './_ui/HomeSchedule';
import { HomeContinueWatch } from './_ui/HomeUI';





// eslint-disable-next-line react-refresh/only-export-components
export const metadata = siteMetadata({
  overwriteTitle: 'nekomi',
  description: 'Nekomi - безкоштовний онлайн-кінотеатр аніме з великою кількістю озвучення на українській мові!'
});



/** 
 * Home page RSC
 * 
 * @scss nk-h
 */
export default async function HomePageRSC() {
  const homeFeedRes = await API.Generic.getFeed({});
  if (!homeFeedRes.success) return HandleServerNormalizedError(homeFeedRes.error);

  const feed = homeFeedRes.response.data;



  return <main className="nk-page nk-h-page">
    <div className="nk-h-headliner">
      <HomeHeadlinerSection feed={feed.headliners} />

      <div className="nk-wrapper nk-h-wrapper">
        <HomeContinueWatch glyph="続" title="ПРОДОВЖИТИ ПЕРЕГЛЯД" items={feed.current_season} />
      </div>
    </div>



    <div className="nk-wrapper nk-h-wrapper">
      <AnimeItemSliderWidget glyph="季" title={`${feed.current_season_title.toUpperCase()} СЕЗОН`} items={feed.current_season.map(DTS.toAnimeItem)} />
    </div>



    {/* Schedule */}
    <HomeScheduleSection currentDayIndex={getUTC().weekDay - 1} />



    <section className="nk-wrapper nk-h-wrapper">
      <AnimeItemSliderWidget glyph="告" title="АНОНСОВАНІ ТАЙТЛИ" items={feed.announcements.map(DTS.toAnimeItem)} />
      <AnimeItemSliderWidget glyph="愛" title="НАЙКРАЩІ ТАЙТЛИ РОКУ" items={feed.titles_of_the_year.map(DTS.toAnimeItem)} />
    </section>



    {/* About section */}
    <section className="nk-h-about">
      <div className="nk-h-about-content">
        {/* Backdrop */}
        <StyledImage src="/assets/home-nekomi-section.gif" width="32px" height="32px" className="nk-h-content_backdrop" />

        {/* Content */}
        <Text4XL tag="h1" text={`nekomi.club`} fontFamily="cormorant" />

        {/* Provide */}
        <div className="nk-h-about-bullet">
          <TextLG text={'—  Просуваємо аніме Українською'} />
          <TextSM text={`Студійний дубляж, фандаб, субтитри\nагрегація інформації та постерів`} color="var(--colors-text-secondary)" center />
        </div>

        {/* Free */}
        <div className="nk-h-about-bullet">
          <TextLG text={'—  Відкрито. Безкоштовно'} />
          <TextSM text={`nekomi.club це аргератор даних про аніме з відкритим вихідним кодом\nми не надаємо способів підтримати проект фінансово`} color="var(--colors-text-secondary)" center />
        </div>

        {/* Socials */}
        <div className="nk-h-about-socials">
          <Link href={conf.variables.telegram_channel} target="_blank">
            <StyledButton size="md" color="transparent" as="div" icon iconLeading={<IcoSocialTelegram width={22} height={22} />} />
          </Link>

          <Link href={conf.variables.github_repository} target="_blank">
            <StyledButton size="md" color="transparent" as="div" icon iconLeading={<IcoSocialGithub width={22} height={22} />} />
          </Link>
        </div>
      </div>

      {/* Gif */}
      <StyledImage src="/assets/home-nekomi-section.gif" width="466px" height="480px" className="nk-h-about_gif" />
    </section>



    <section className="nk-wrapper nk-h-wrapper">
      <AnimeItemSliderWidget glyph="榜" title={`ТОП ${feed.previous_season_title.toUpperCase()} СЕЗОНУ`} items={feed.previous_season_top.map(DTS.toAnimeItem)} />
    </section>
  </main>;
}