import { createContext, ReactNode } from 'react';



export type IStoreUserList = {
  id: string
  icon: ReactNode
  name: string
  anime_ids: string[]
}

export type IUIStoreContextProps = {
  is_authorized: boolean
  user_lists: IStoreUserList[]
  toggle_user_list_anime(list_id: string, anime_id: string): void
}

export const UIStoreContext = createContext<IUIStoreContextProps>({} as IUIStoreContextProps);