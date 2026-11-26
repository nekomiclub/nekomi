import { IRSCProps } from '~/shared/types/PagesParams';
import { NoConnectionErrorWidget, NotFoundErrorWidget, WentWrongErrorWidget } from '~/widgets/ErrorWidget';



export default async function RSC(props: IRSCProps<undefined, { type: 'no-connection' | 'not-found' | 'went-wrong' }>) {
  const { type } = await props.searchParams;

  if (type === 'no-connection') return <NoConnectionErrorWidget code="NO_CONNECTION_CODE" />;
  if (type === 'not-found') return <NotFoundErrorWidget />;
  if (type === 'went-wrong') return <WentWrongErrorWidget code="WENT_WRONG_CODE" />;
}