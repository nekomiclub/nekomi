import { Metadata } from 'next';
import MaterialExtensionOff from '@nekomi/icons/MaterialExtensionOff.js';
import MaterialVisibilityLock from '@nekomi/icons/MaterialVisibilityLock.js';
import { AnimeItem } from '@nekomi/ui/features/AnimeItem';
import { Text2XL, TextMD } from '@nekomi/ui/shared/ui/StyledText';
import { StyledTooltip } from '@nekomi/ui/shared/ui/StyledTooltip';
import { notFound } from 'next/navigation';

import { UserLibItem } from '~/app/user/[username]/_components/UserUI';
import { TUserLib } from '~/shared/lib/api/api-types';
import { getCachedUserLib } from '~/shared/lib/cached-api';
import DTS from '~/shared/services/DTS';
import { UserListNameMap } from '~/shared/types/constants';
import { IRSCProps, IUserLibPageProps } from '~/shared/types/PagesParams';
import { HandleMetadataNormalizedError, HandleServerNormalizedError } from '~/shared/utilities/handle-normalized-errors';
import siteMetadata from '~/shared/utilities/site-metadata';
import EntityLayout from '~/widgets/EntityLayoutWidget/EntityLayout.widget';



type PagePropsType = IRSCProps<IUserLibPageProps>



// eslint-disable-next-line react-refresh/only-export-components
export async function generateMetadata(props: PagePropsType): Promise<Metadata> {
  const { username, lib_id } = await props.params;

  const targetUserLibRes = await getCachedUserLib(username, lib_id);
  if (!targetUserLibRes.success) return HandleMetadataNormalizedError(targetUserLibRes.error);

  const { user, libs } = targetUserLibRes.response.data;

  const lib = libs.find(lib => lib.id === lib_id);
  if (!lib) return notFound(); // Throw not found if target user lib is not found

  return siteMetadata({
    overwriteTitle: `${UserListNameMap[lib.type]} ― тека @${user.username} на nekomi`,
    description: `Список аніме @${user.username}`,
    robots: ['nofollow', 'noindex']
  });
}



export default async function ULibPageRSC(props: PagePropsType) {
  const { username, lib_id } = await props.params;

  const userLibRes = await getCachedUserLib(username, lib_id);
  if (!userLibRes.success) return HandleServerNormalizedError(userLibRes.error);
  const { catalog, libs, user, is_owner } = userLibRes.response.data;

  const lib = libs.find(el => el.id === lib_id);
  if (!lib) return notFound(); // Throw not found if target user lib is not found

  const sortedLibs: TUserLib[] = [
    libs.find(el => el.type === 'favorite'),
    libs.find(el => el.type === 'watching'),
    libs.find(el => el.type === 'watched'),
    libs.find(el => el.type === 'plans'),
    libs.find(el => el.type === 'delayed'),
  ].filter(el => el !== undefined).filter(el => el.type !== lib.type);



  return <>
    <EntityLayout type="user_lib" user={user} />

    <div className="wrapper pt-[24px] gap-[24px]">
      {/* Title */}
      <div className="flex items-center gap-[16px]">
        {is_owner && !lib.is_public && <StyledTooltip content="Прихована тека, вона доступна тільки вам" className="flex items-center">
          <MaterialVisibilityLock size={20} color="#555" />
        </StyledTooltip>}

        <div className="flex items-center gap-[8px]">
          <Text2XL tag="h2" text={UserListNameMap[lib.type]} bold className="flex-shrink-0 whitespace-nowrap" />
          {lib.anime_ids.length !== 0 && <TextMD text={`(${lib.anime_ids.length})`} className="text-[24px] flex-shrink-0" color="var(--colors-text-muted)" />}
        </div>

        <div className="w-full h-[2px] bg-dark-light"></div>
      </div>

      {catalog.length === 0 && <div className="w-full flex justify-center items-center gap-[16px] py-[24px]">
        <MaterialExtensionOff size={64} color="#fff" />

        <div className="flex flex-col gap-[8px]">
          <Text2XL tag="h3" text={`Ця тека порожня`} bold />
          <TextMD text={`Вона оновиться після того як сюди буде додане аніме`} color="var(--colors-text-muted)" />
        </div>
      </div>}

      {catalog.length !== 0 && <div className="grid gap-[16px] grid-cols-7 max-[1645px]:grid-cols-6 max-[1470px]:grid-cols-5 max-[1250px]:grid-cols-4 max-[940px]:grid-cols-3 max-[720px]:grid-cols-2">
        {catalog.toReversed().map((anime, i) => {
          return <AnimeItem {...DTS.toAnimeItem(anime)} className="max-[720px]:!min-w-[160px]" key={`userlib-${lib.id}--${i}`} />;
        })}
      </div>}

      <div className="flex flex-wrap gap-[8px]">
        {sortedLibs.map(lib => {
          return <UserLibItem lib={lib} user={user} key={`user-libitem--${lib.id}`} />;
        })}
      </div>
    </div>
  </>;
}