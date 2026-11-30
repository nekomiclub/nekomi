import { FC } from 'react';
import MaterialCottage from '@nekomi/icons/MaterialCottage.js';
import { StyledButton } from '@nekomi/ui/shared/ui/StyledButton';
import { Text2XL, TextMD } from '@nekomi/ui/shared/ui/StyledText';
import Link from 'next/link';



/**
 * Not found error widget
 * 
 * @scss .nk-error-nf
 */
const NotFoundErrorWidget: FC = (props) => {
  return <div className="nk-page nk-wrapper nk-error">
    <img src={'/assets/NotFoundIllust.svg'} alt="Page not found illustration" width={540} height={267} />

    {/* Message */}
    <div className="nk-error-message">
      <Text2XL tag="h1" text={`Ain't Nobody Here But Us Chickens`} center bold />
      <TextMD text={`Сторінка яку ви шукаєте — не існує`} color="var(--colors-text-secondary)" center />
    </div>

    {/* Go to home */}
    <Link href={'/'}>
      <StyledButton size="md" color="primary" label={`На головну`} iconLeading={<MaterialCottage />} as="div" />
    </Link>
  </div>;
};

export default NotFoundErrorWidget;