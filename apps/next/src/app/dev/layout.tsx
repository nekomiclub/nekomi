import { notFound } from 'next/navigation';

import { isDevelopment } from '~/conf';
import { ILayoutProps } from '~/shared/types/PagesParams';
import siteMetadata from '~/shared/utilities/site-metadata';



/* eslint-disable-next-line */
export const metadata = siteMetadata({
  robots: ['nofollow', 'noindex']
});



export default async function Layout(props: ILayoutProps) {
  if (!isDevelopment) return notFound();

  return props.children;
}