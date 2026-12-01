import './styles.scss';

import { Metadata } from 'next';
import MaterialCalendarMonth from '@nekomi/icons/MaterialCalendarMonth.js';
import { TextMD } from '@nekomi/ui/shared/ui/StyledText';
import { StyledTooltip } from '@nekomi/ui/shared/ui/StyledTooltip';

import { conf } from '~/conf';
import Routes from '~/routes';
import { TUserLib } from '~/shared/lib/api/api-types';
import { getCachedUser } from '~/shared/lib/cached-api';
import { IRSCProps, IUserPageProps } from '~/shared/types/PagesParams';
import { HandleServerNormalizedError } from '~/shared/utilities/handle-normalized-errors';
import siteMetadata from '~/shared/utilities/site-metadata';
import { getUTC, timestampToDayMonth, wordDeclination } from '~/shared/utilities/utilities';
import EntityLayout from '~/widgets/EntityLayoutWidget/EntityLayout.widget';

import { UserLibItem, UserTitle } from './_components/UserUI';



// eslint-disable-next-line react-refresh/only-export-components
export async function generateMetadata(
  props: IRSCProps<IUserPageProps>,
): Promise<Metadata> {
  const params = await props.params;
  const { username } = params;

  const userRes = await getCachedUser(username);
  if (!userRes.success) {
    if (userRes.error.status === 404) return siteMetadata({ title: 'Користувач не знайдений', robots: ['nofollow', 'noindex'] });

    return siteMetadata({ title: 'Щось пішло не так ...', robots: ['nofollow', 'noindex'] });
  }

  const user = userRes.response.data.user;
  const title = `@${user.username}`;
  const description = `Профіль користувача`;

  return siteMetadata({
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'profile',
      images: user.avatar,
      username: user.username,
      url: Routes.user.path({ username }),
      locale: 'uk_UA',
      siteName: conf.domain.split('.')[0],
    }
  });
}



export default async function UserPageRSC(props: IRSCProps<IUserPageProps>) {
  const params = await props.params;
  const { username } = params;

  const userRes = await getCachedUser(username);
  if (!userRes.success) return HandleServerNormalizedError(userRes.error);

  const user = {
    ...userRes.response.data.user,
    ...userRes.response.data.user_extended!
  };
  const libs = user.libs ?? [];

  const animeSeen = libs.find(el => el.type === 'watched')?.anime_ids.length ?? 0;
  const viewtime = Math.floor(user.total_viewtime / 60 / 60);
  const daysOnNekomi = Math.round((getUTC().timestamp - getUTC(user.created_at).timestamp) / 60000 / 60 / 24);

  const sortedLibs: TUserLib[] = [
    libs.find(el => el.type === 'favorite'),
    libs.find(el => el.type === 'watching'),
    libs.find(el => el.type === 'watched'),
    libs.find(el => el.type === 'plans'),
    libs.find(el => el.type === 'delayed')
  ].filter(el => el !== undefined);



  return <>
    <EntityLayout type="user_profile" user={user} />

    <div className="wrapper pt-[24px] gap-[24px]">
      {/* <div className="flex gap-[8px] w-full overflow-x-auto ui-hideScroll">
        <UserStatisticsItem animeSeen={animeSeen} />
        <UserStatisticsItem viewtime={viewtime} />
      </div> */}

      {libs.length !== 0 && <div className="flex flex-col gap-[16px]" id="user-libs">
        <UserTitle title="Теки" />

        <div className="flex flex-wrap gap-[8px]">
          {sortedLibs.map(lib => {
            return <UserLibItem lib={lib} user={user} key={`user-libitem--${lib.id}`} />;
          })}
        </div>
      </div>}

      <div className="flex items-center gap-[8px]">
        <MaterialCalendarMonth size={16} color="#555555" />

        <StyledTooltip content={`Акаунт зареєстровано: ${timestampToDayMonth(getUTC(user.created_at).timestamp)}`}>
          <TextMD text={`${daysOnNekomi} ${wordDeclination(daysOnNekomi, ['день', 'дні', 'днів'])} на nekomi!`} className="text-[12px]" color="var(--colors-text-muted)" />
        </StyledTooltip>
      </div>
    </div>
  </>;
}