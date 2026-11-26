'use client';

import { FC } from 'react';
import MaterialEmergencyHome from '@nekomi/icons/MaterialEmergencyHome.js';
import MaterialRefresh from '@nekomi/icons/MaterialRefresh.js';
import { StyledButton } from '@nekomi/ui/shared/ui/StyledButton';
import { TextMD, TextXL, TextXS } from '@nekomi/ui/shared/ui/StyledText';
import Link from 'next/link';

import conf from '~/conf';



type IProps = {
  code?: string
}



/**
 * Went wrong error widget
 * 
 * @scss .nk-error-ww
 */
const WentWrongErrorWidget: FC<IProps> = (props) => {
  const refreshPage = () => window.location.reload();



  return <div className="nk-page nk-wrapper nk-error">
    <img src={'/assets/WentWrongIllust.svg'} alt="Something went wrong illustration" width={610} height={258} />

    {/* Message */}
    <div className="nk-error-message">
      <TextXL tag="h1" text={`Щось пішло не так`} center bold />
      <TextMD text={`Спробуйте пізніше або повідомте нам про помилку`} color="var(--colors-text-secondary)" center />
    </div>

    {/* Actions */}
    <div className="nk-error-ww-actions">
      <StyledButton size="md" color="primary" label="Спробувати ще раз" iconLeading={<MaterialRefresh />} onClick={refreshPage} />

      <Link href={conf.variables.telegram_channel} target="_blank">
        <StyledButton size="md" color="secondary" as="div" label="Повідомити про помилку" iconLeading={<MaterialEmergencyHome />} />
      </Link>
    </div>

    {/* Code */}
    {props.code && <TextXS text={props.code} color="var(--colors-text-muted)" className="nk-error-ww_code" />}
  </div>;
};

export default WentWrongErrorWidget;