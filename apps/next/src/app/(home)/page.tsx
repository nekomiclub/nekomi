import './styles.scss';

import { StyledButton } from '@nekomi/ui/shared/ui/StyledButton';
import { StyledImage } from '@nekomi/ui/shared/ui/StyledImage';
import { TextLG, TextSM } from '@nekomi/ui/shared/ui/StyledText';
import { Text4XL } from '@nekomi/ui/shared/ui/StyledText/StyledText.jsx';
import Link from 'next/link';

import conf from '~/conf';
import { IcoSocialGithub, IcoSocialTelegram } from '~/shared/components/Icons';
import API from '~/shared/lib/api';
import { HandleServerNormalizedError } from '~/shared/utilities/handle-normalized-errors';
import siteMetadata from '~/shared/utilities/site-metadata';

import HomeHero from './_ui/HomeHero';
import { HomeContinueWatch, HomeHeading, HomeItemsCategory } from './HomePage';





// eslint-disable-next-line react-refresh/only-export-components
export const metadata = siteMetadata({
  overwriteTitle: 'nekomi',
  description: 'Nekomi - безкоштовний онлайн-кінотеатр аніме з великою кількістю озвучення на українській мові!'
});



export default async function HomePageRSC() {
  const homeFeedRes = await API.Generic.getFeed({});
  if (!homeFeedRes.success) return HandleServerNormalizedError(homeFeedRes.error);

  const feed = homeFeedRes.response.data;



  return <main className="nk-page nk-h-page">
    <HomeHero feed={feed.headliners} />

    <section className="nk-wrapper nk-h-wrapper">
      <HomeContinueWatch glyph="続" title="ПРОДОВЖИТИ ПЕРЕГЛЯД" items={feed.current_season} />
      <HomeItemsCategory glyph="季" title={`${feed.current_season_title.toUpperCase()} СЕЗОН`} items={feed.current_season} />
    </section>



    {/* Schedule */}
    <section className="nk-h-schedule">
      {/* Gif */}
      <StyledImage src="/assets/home-schedule-section.gif" width="560px" height="420px" className="nk-h-about_gif" />

      <div className="nk-h-schedule-content">
        {/* Backdrop */}
        <StyledImage src="/assets/home-schedule-section.gif" width="32px" height="32px" className="nk-h-content_backdrop" />

        {/* Tabs */}
        <div className="nk-h-schedule-days">
          <div className="nk-h-schedule-days-heading">
            <HomeHeading glyph="予" title="РОЗКЛАД ВИХОДУ СЕРІЙ" />

            <TextSM text={`Наступні серії будуть показані на телекранах Японії в цей день. Локалізовані версії будуть опубліковані згодом`} color="var(--colors-text-secondary)" />
          </div>

          {/* // TODO: Add tabs */}
          <div className="nk-h-schedule-days-tabs">
            <StyledButton size="md" color="transparent" label={`Понеділок`} className="nk-h-schedule-days_tab" />
            <StyledButton size="md" color="transparent" label={`Вівторок`} className="nk-h-schedule-days_tab" />
            <StyledButton size="md" color="transparent" label={`Середа`} className="nk-h-schedule-days_tab" />
            <StyledButton size="md" color="transparent" label={`Четвер`} className="nk-h-schedule-days_tab" />
            <StyledButton size="md" color="transparent" label={`П’ятниця`} className="nk-h-schedule-days_tab" />
          </div>
        </div>
      </div>
    </section>



    <section className="nk-wrapper nk-h-wrapper">
      <HomeItemsCategory glyph="告" title="АНОНСОВАНІ ТАЙТЛИ" items={feed.announcements} />
      <HomeItemsCategory glyph="愛" title="НАЙКРАЩІ ТАЙТЛИ РОКУ" items={feed.titles_of_the_year} />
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
      <HomeItemsCategory glyph="榜" title={`ТОП ${feed.previous_season_title.toUpperCase()} СЕЗОНУ`} items={feed.previous_season_top} />
    </section>
  </main>;
}