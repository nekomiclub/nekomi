import { FC } from 'react';
import MaterialEdit from '@nekomi/icons/MaterialEdit.js';
import MaterialStar from '@nekomi/icons/MaterialStar.js';
import MaterialSupervisorAccount from '@nekomi/icons/MaterialSupervisorAccount.js';
import MaterialUngroup from '@nekomi/icons/MaterialUngroup.js';
import Link from 'next/link';

import Routes from '~/routes';
import { IcoSocialTelegram } from '~/shared/components/Icons';
import StyledImage from '~/shared/components/styled/StyledImage';
import { TTeamMemberExtended } from '~/shared/lib/api/api-types';
import cn from '~/shared/utilities/classnames';



interface ITeamAboutLinkProps {
  link: string
  label: 'telegram' | 'tiktok' | 'youtube' | 'instagram' | 'monobank' | 'diaka' | 'bymeacoffee' | 'patreon'
}

interface ITeamMemberProps {
  member: TTeamMemberExtended
}



export const TeamAboutLink: FC<ITeamAboutLinkProps> = (props) => {
  return <li>
    <Link href={props.link} className="tpg-about_link flex items-center gap-[16px] py-[6px] px-[16px]" prefetch={false}>
      {props.label === 'telegram' && <IcoSocialTelegram width={24} height={24} fill="#555" />}
      {props.label !== 'telegram' && <MaterialUngroup size={24} color="#555" />}

      <p className="text-grey-new text-[24px]  max-lg:text-[16px]">{`${props.label.charAt(0).toUpperCase()}${props.label.slice(1)}`}</p>
    </Link>
  </li>;
};



export const TeamMember: FC<ITeamMemberProps> = (props) => {
  return <Link href={Routes.user.path({ username: props.member.username })} className="p-[16px] flex grow min-w-[250px] basis-[270px] max-w-[420px] gap-[16px] items-center bg-dark-medium rounded-[4px] w-full duration-200 border border-dark-light hover:bg-dark-light focus-visible:bg-dark-light max-sm:max-w-none outline-none" prefetch={false}>
    <StyledImage height="64px" width="64px" src={props.member.avatar} className="rounded-[4px] overflow-hidden" />

    <div className="flex flex-col gap-[8px] w-full">
      <p className={cn(`text-white  text-[20px] max-md:text-[20px] line-clamp-1 text-ellipsis break-all w-full`, props.member.role === 'leader' && 'font-bold !text-primary')}>@{props.member.username}</p>

      <div className="flex items-center gap-[8px]">
        {props.member.role === 'leader' && <MaterialStar size={24} color="#fff" />}
        {props.member.role === 'editor' && <MaterialEdit size={24} color="#555" />}
        {props.member.role === 'member' && <MaterialSupervisorAccount size={24} color="#555" />}

        {props.member.role === 'leader' && <p className="text-white">Лідер</p>}
        {props.member.role !== 'leader' && <p className="text-grey-new">
          {props.member.role === 'editor' && 'Редактор'}
          {props.member.role === 'member' && 'Учасник'}
        </p>}
      </div>
    </div>
  </Link>;
};