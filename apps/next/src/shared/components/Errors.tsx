'use client';

import { FC } from 'react';
import MaterialCottage from '@nekomi/icons/MaterialCottage.js';
import MaterialEmergencyHome from '@nekomi/icons/MaterialEmergencyHome.js';
import MaterialRefresh from '@nekomi/icons/MaterialRefresh.js';
import { StyledButton } from '@nekomi/ui/shared/ui/StyledButton';
import { Text2XL, TextMD, TextXL, TextXS } from '@nekomi/ui/shared/ui/StyledText';
import { AxiosError } from 'axios';
import Image from 'next/image';
import Link from 'next/link';

import conf, { isDevelopment } from '~/conf';

import { NotifyError } from './nofity/NotifyStatus';




interface IErrorWentWrongProps {
  code?: string
}

export function HandleClientError(e: unknown) {
  if (e instanceof AxiosError) {
    if (isDevelopment) console.error(e);

    NotifyError({ message: e.response?.data?.message ?? e.message, title: `HTTP - ${e.status ?? e.code}` });
  } else {
    console.error(e);
    NotifyError({ message: `При обробці запиту виникла невідома помилка. Створіть тікет з логом консолі (F12)`, title: 'Щось пішло не так...' });
  }
}



type IErrorNoConnectionProps = {
  code?: string
}

export const ErrorNoConnection: FC<IErrorNoConnectionProps> = (props) => {
  return <div className="wrapper cui-error-wrapper">
    <Image src={'/assets/NoConnectionIllust.svg'} alt="Server is not available illustration" width={380} height={491} />

    <div className="flex flex-col gap-2 items-center">
      <Text2XL tag="h1" text={`Неможливо зв’язатись з сервером`} center bold />
      <TextMD text={`Перевірте ваше підключення до інтернету або зачекайте поки ми вирішимо проблему`} color="var(--colors-text-secondary)" center />
      {props.code && <TextXS text={props.code} color="var(--colors-text-muted)" center />}
    </div>

    <Link href={conf.variables.telegram_channel} target="_blank">
      <StyledButton size="md" as="div" label="Повідомити про проблему" color="secondary" iconLeading={<MaterialEmergencyHome />} />
    </Link>
  </div>;
};



export const ErrorNotFound: FC = () => {
  return <div className="wrapper cui-error-wrapper">
    <Image src={'/assets/NotFoundIllust.svg'} alt="Page not found illustration" width={540} height={267} />

    <div className="flex flex-col gap-2 items-center">
      <Text2XL tag="h1" text={`Сторінку не знайдено`} center bold />
      <TextMD text={`Ми шукали всюди, але все ж не змогли знайти сторінку, яку ви шукаєте`} color="var(--colors-text-secondary)" center />
    </div>

    <Link href={'/'}>
      <StyledButton size="md" color="primary" label={`На головну`} iconLeading={<MaterialCottage />} as="div" />
    </Link>
  </div>;
};



export const ErrorWentWrong: FC<IErrorWentWrongProps> = (props) => {
  const refreshPage = () => window.location.reload();



  return <div className="wrapper cui-error-wrapper">
    <Image src={'/assets/WentWrongIllust.svg'} alt="Something went wrong illustration" width={610} height={258} />

    <div className="flex flex-col gap-2 items-center">
      <TextXL tag="h1" text={`Щось пішло не так`} center bold />
      <TextMD text={`Спробуйте пізніше або повідомте нам про помилку`} color="var(--colors-text-secondary)" center />
    </div>

    <div className="flex items-center gap-2">
      <StyledButton size="md" color="primary" label="Спробувати ще раз" iconLeading={<MaterialRefresh />} onClick={refreshPage} />

      <Link href={conf.variables.telegram_channel} target="_blank">
        <StyledButton size="md" color="secondary" as="div" label="Повідомити про помилку" iconLeading={<MaterialEmergencyHome />} />
      </Link>
    </div>

    {props.code && <TextXS text={props.code} color="var(--colors-text-muted)" className="absolute bottom-[40px] left-[50%] translate-x-[-50%]" />}
  </div>;
};