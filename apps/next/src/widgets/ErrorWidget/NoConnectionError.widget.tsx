import { FC } from 'react';
import MaterialEmergencyHome from '@nekomi/icons/MaterialEmergencyHome.js';
import { StyledButton } from '@nekomi/ui/shared/ui/StyledButton';
import { Text2XL, TextMD, TextXS } from '@nekomi/ui/shared/ui/StyledText';
import Link from 'next/link';

import conf from '~/conf';



type IProps = {
  code?: string
}



/**
 * No connection error widget
 * 
 * @scss .nk-error-nc
 */
const NoConnectionErrorWidget: FC<IProps> = (props) => {
  return <div className="nk-page nk-wrapper nk-error">
    <img src={'/assets/NoConnectionIllust.svg'} alt="Server is not available illustration" width={380} height={491} />

    {/* Message */}
    <div className="nk-error-message">
      <Text2XL tag="h1" text={`Неможливо зв’язатись з сервером`} center bold />
      <TextMD text={`Перевірте ваше підключення до інтернету або зачекайте поки ми вирішимо проблему`} color="var(--colors-text-secondary)" center />
      {props.code && <TextXS text={props.code} color="var(--colors-text-muted)" center />}
    </div>

    {/* Send report */}
    <Link href={conf.variables.telegram_channel} target="_blank">
      <StyledButton size="md" as="div" label="Повідомити про проблему" color="secondary" iconLeading={<MaterialEmergencyHome />} />
    </Link>
  </div>;
};

export default NoConnectionErrorWidget;