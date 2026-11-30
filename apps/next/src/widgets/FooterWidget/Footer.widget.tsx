import { FC } from 'react';
import MaterialCodeBlocks from '@nekomi/icons/MaterialCodeBlocks.js';
import MaterialContract from '@nekomi/icons/MaterialContract.js';
import MaterialEncrypted from '@nekomi/icons/MaterialEncrypted.js';
import { StyledImage } from '@nekomi/ui/shared/ui/StyledImage';
import { TextMD } from '@nekomi/ui/shared/ui/StyledText';
import Link from 'next/link';

import { conf } from '~/conf';
import Routes from '~/routes';
import { IcoSocialTelegram } from '~/shared/components/Icons';



/**
 * Footer widget
 * 
 * @scss nk-footer
 */
const FooterWidget: FC = () => {
  return <footer className="nk-footer">
    {/* Backdrop */}
    <StyledImage width="100%" height="100%" src="/assets/footer-bg.png" className="nk-footer_backdrop" />

    <div className="nk-wrapper nk-footer-wrapper">
      <Link href={Routes.home.path()}>
        <TextMD text={`nekomi`} bold className="nk-footer_nekomi" />
      </Link>

      <ul className="nk-footer-nav">
        <li>
          <Link href={conf.variables.github_repository} className="nk-footer-link">
            <MaterialCodeBlocks size={20} color="#fff" />
            <TextMD text={`Вихідний код`} />
          </Link>
        </li>

        <li>
          <Link href={Routes.legal_tos.path()} className="nk-footer-link">
            <MaterialContract size={20} color="#fff" />
            <TextMD text={`Угода користувача`} />
          </Link>
        </li>

        <li>
          <Link href={Routes.legal_privacy.path()} className="nk-footer-link">
            <MaterialEncrypted size={20} color="#fff" />
            <TextMD text={`Політика конфіденційності`} />
          </Link>
        </li>
      </ul>

      <ul className="h-[50px] flex justify-center items-center gap-[16px]">
        <li>
          <Link href={conf.variables.telegram_channel} className="nk-footer-social">
            <IcoSocialTelegram width={32} height={32} fill="#fff" />
          </Link>
        </li>
      </ul>
    </div>
  </footer>;
};

export default FooterWidget;