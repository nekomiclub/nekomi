import { Metadata } from 'next';
import { StyledMarkdown } from '@nekomi/ui/shared/ui/StyledMarkdown';

import { ILegalPagesQueryParams, IRSCProps } from '~/shared/types/PagesParams';
import { getDocumentMarkdown } from '~/shared/utilities/get-document-markdown';
import siteMetadata from '~/shared/utilities/site-metadata';

import { LegalArticle, LegalHeader, LegalWrapper } from '../_ui/LegalUI';



type PageParamsType = IRSCProps<undefined, ILegalPagesQueryParams>



// eslint-disable-next-line react-refresh/only-export-components
export async function generateMetadata(
  props: PageParamsType,
): Promise<Metadata> {
  let { lang } = await props.searchParams;
  if (!lang) lang = 'uk';



  return siteMetadata({
    title: lang === 'uk' ? 'Політика конфіденційності' : 'Privacy Policy',
  });
}



export default async function PrivacyPolicyRSC(props: PageParamsType) {
  let { lang } = await props.searchParams;
  if (!lang) lang = 'uk';

  const markdown = await getDocumentMarkdown(lang === 'uk' ? 'privacy_policy.uk.md' : 'privacy_policy.md');

  return <LegalWrapper>
    <LegalHeader />

    <LegalArticle>
      <StyledMarkdown {...{ markdown }} />
    </LegalArticle>
  </LegalWrapper >;
}