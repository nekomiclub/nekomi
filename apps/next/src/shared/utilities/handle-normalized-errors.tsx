import { EmitErrorNotification } from '@nekomi/ui/shared/ui/Notifications';
import { notFound } from 'next/navigation';

import { isDevelopment, isProduction } from '~/conf';
import { NoConnectionTypeErrorCodes, NotFoundErrorStatuses } from '~/shared/types/types';
import { ErrorWentWrongMetadata } from '~/shared/utilities/site-metadata';
import { NoConnectionErrorWidget, WentWrongErrorWidget } from '~/widgets/ErrorWidget';

import { NormalizedErrorType } from './normalize-error';



/** 
 * Handle server-side normalized errors
 * 
 * Emit server log on each error in development mode
 * Emit server log on fatal errors (>=500) only in production mode
 */
export async function HandleServerNormalizedError(e: NormalizedErrorType) {
  if (isDevelopment) console.error(e);

  // Handle no connection errors
  if (e.code && NoConnectionTypeErrorCodes.includes(e.code)) {
    return <NoConnectionErrorWidget code={e.code} />;
  }

  // Treat Unauthorized, Forbidden, Not Found as not found
  if (e.status && NotFoundErrorStatuses.includes(e.status)) {
    return notFound();
  }

  // Handle server errors
  if (e.status && e.status >= 500) {
    if (isProduction) console.error(e);

    return <WentWrongErrorWidget code={e.code} />;
  }

  return <WentWrongErrorWidget />;
}



/** Handle client-side normalized errors */
export function HandleClientNormalizedError(e: NormalizedErrorType) {
  console.error(e);

  EmitErrorNotification({ title: `Щось пішло не так ...` });
}



/** Handle metadata normalized errors */
export function HandleMetadataNormalizedError(e: NormalizedErrorType) {
  if (e.status && NotFoundErrorStatuses.includes(e.status)) return notFound();

  return ErrorWentWrongMetadata;
}