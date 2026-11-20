import { ErrorNoConnection, ErrorNotFound, ErrorWentWrong } from '~/shared/components/Errors';
import { IRSCProps } from '~/shared/types/PagesParams';



export default async function RSC(props: IRSCProps<undefined, { type: 'no-connection' | 'not-found' | 'went-wrong' }>) {
  const { type } = await props.searchParams;

  if (type === 'no-connection') return <ErrorNoConnection code="NO_CONNECTION_CODE" />;
  if (type === 'not-found') return <ErrorNotFound />;
  if (type === 'went-wrong') return <ErrorWentWrong code="WENT_WRONG_CODE" />;
}