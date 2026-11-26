import { notFound } from 'next/navigation';

import { isDevelopment } from '~/conf';
import siteMetadata from '~/shared/lib/site-metadata';
import { ILayoutProps } from '~/shared/types/PagesParams';



/* eslint-disable-next-line */
export const metadata = siteMetadata({
  robots: ['nofollow', 'noindex']
});



export default async function Layout(props: ILayoutProps) {
  if (!isDevelopment) return notFound();

  return props.children;
}