import TMaterialSymbolName from '@nekomi/icons/types';

import { USER_LIB_TYPE_ENUM } from '../lib/api/api-types';



export const UserListNameMap: Record<USER_LIB_TYPE_ENUM, string> = {
  [USER_LIB_TYPE_ENUM.favorite]: 'Улюблені',
  [USER_LIB_TYPE_ENUM.watching]: 'Переглядаю',
  [USER_LIB_TYPE_ENUM.watched]: 'Переглянуті',
  [USER_LIB_TYPE_ENUM.plans]: 'Заплановані',
  [USER_LIB_TYPE_ENUM.delayed]: 'Відкладені',
};

export const UserListIconMap: Record<USER_LIB_TYPE_ENUM, TMaterialSymbolName> = {
  [USER_LIB_TYPE_ENUM.favorite]: 'Favorite',
  [USER_LIB_TYPE_ENUM.watching]: 'Visibility',
  [USER_LIB_TYPE_ENUM.watched]: 'BookmarkAdded',
  [USER_LIB_TYPE_ENUM.plans]: 'Stack',
  [USER_LIB_TYPE_ENUM.delayed]: 'AutoDelete',
};