'use client';

import { FC } from 'react';
import MaterialFlag from '@nekomi/icons/MaterialFlag.js';
import { ModalButton, ModalWindow } from '@nekomi/ui/shared/ui/Modal';
import { StyledButton } from '@nekomi/ui/shared/ui/StyledButton';
import { StyledTooltip } from '@nekomi/ui/shared/ui/StyledTooltip';
import Link from 'next/link';

import { conf } from '~/conf';
import { IcoSocialGithub, IcoSocialTelegram } from '~/shared/components/Icons';
import { cn } from '~/shared/utilities/classnames';



interface IReportButtonProps {
  type: 'icon' | 'text' | 'button'
  text?: string
  className?: string
}



const REPORT_MODAL_ID = `report-modal-generic`;



export const ReportModal: FC = (props) => {
  return <ModalWindow className="px-[24px] py-[40px] max-w-[700px] w-full" id={REPORT_MODAL_ID}>
    <div className="w-full bg-dark-primary flex flex-col gap-[24px] p-[16px] rounded-[4px]">
      <div className="flex flex-col gap-[8px] items-center">
        <MaterialFlag size={64} color="#fff" />

        <div className="flex flex-col gap-[4px] items-center">
          <p className="text-white text-[24px]  text-center">Репорт</p>
          <p className="text-grey-new text-[14px]  text-center">Допоможіть нам покращити nekomi.club</p>
        </div>
      </div>

      <div className="flex gap-[8px]">
        <Link href={conf.variables.telegram_channel} target="_blank" className="p-[16px] w-full bg-dark-medium rounded-[2px] border border-dark-light flex flex-col items-center gap-[8px] duration-200 hover:bg-dark-light focus-visible:bg-dark-light">
          <IcoSocialTelegram width={64} height={64} fill="#fff" />

          <p className="text-white text-center ">Написати в телеграм</p>
        </Link>

        <Link href={`${conf.variables.github_repository_client}/issues`} target="_blank" className="p-[16px] w-full bg-dark-medium rounded-[2px] border border-dark-light flex flex-col items-center gap-[8px] duration-200 hover:bg-dark-light focus-visible:bg-dark-light">
          <IcoSocialGithub width={64} height={64} fill="#fff" />

          <p className="text-white text-center ">Створити issue на гітхаб</p>
        </Link>
      </div>
    </div>
  </ModalWindow>;
};



export const ReportButton: FC<IReportButtonProps> = (props) => {
  const text = props.text ?? `Створити тікет`;



  return <>
    {props.type === 'icon' && <StyledTooltip content={text} className={cn(`z-[5] w-fit h-fit`, props.className)}>
      <ModalButton popupId={REPORT_MODAL_ID}>
        <StyledButton size="md" color="default" icon as="div" iconLeading={<MaterialFlag />} className={cn('w-[40px] h-[40px] flex justify-center items-center rounded-[4px]')} />
      </ModalButton>
    </StyledTooltip>}

    {props.type === 'text' && <ModalButton className={cn('flex justify-center items-center gap-[8px]')} popupId={REPORT_MODAL_ID}>
      <MaterialFlag size={24} color="#555" />

      <p className="text-grey-new ">{text}</p>
    </ModalButton>}

    {props.type === 'button' && <ModalButton popupId={REPORT_MODAL_ID}>
      <StyledButton size="md" color="default" as="div" className={cn('flex justify-center items-center gap-[8px] px-[16px] py-[8px]')}>
        <MaterialFlag size={24} color="#fff" />

        <p className="text-white ">{text}</p>
      </StyledButton>
    </ModalButton>}
  </>;
};