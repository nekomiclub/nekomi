'use client';

import { FC, ReactNode, useId, useMemo } from 'react';
import MaterialBookmarkAdd from '@nekomi/icons/MaterialBookmarkAdd.js';

import { useUIStore } from '#ui/shared/hooks/useUIStore.js';
import { StyledButton, StyledButtonSizeType } from '#ui/shared/ui/StyledButton';
import { StyledCheckbox } from '#ui/shared/ui/StyledCheckbox';
import { StyledMenu, StyledMenuRoot, StyledMenuTrigger } from '#ui/shared/ui/StyledMenu';
import { TextMD } from '#ui/shared/ui/StyledText';
import cn from '#ui/shared/utilities/clsx.js';



export type IEditListsAnimeFeatureProps = {
  animeId: string

  className?: string

  /** @default 8 */
  sideOffset?: number

  /** @default sm */
  triggerSize?: StyledButtonSizeType
}



/**
 * Edit lists anime feature
 * 
 * @scss nkf-el
 */
const EditListsAnimeFeature: FC<IEditListsAnimeFeatureProps> = (props) => {
  const id = useId();
  const store = useUIStore();

  const listedInLib = useMemo(() => {
    return store.user_lists.find(el => el.anime_ids.includes(props.animeId));
  }, [props.animeId, store.user_lists]);

  const listedInLibs = useMemo(() => {
    return store.user_lists.filter(el => el.anime_ids.includes(props.animeId));
  }, [props.animeId, store.user_lists]);



  return store.is_authorized && <StyledMenuRoot>
    <StyledMenuTrigger className={props.className}>
      <StyledButton
        as="div"
        size={props.triggerSize ?? 'sm'}
        color={listedInLib ? 'secondary' : 'default'}
        label={listedInLib
          ? `${listedInLib.name.toUpperCase()}${listedInLibs.length > 1
            ? ` +${listedInLibs.length - 1}`
            : ''}`
          : 'ДОДАТИ В СПИСОК'}
        className={cn(`nkf-el-trigger_button`)}
        iconLeading={listedInLib ? listedInLib.icon : <MaterialBookmarkAdd />} />
    </StyledMenuTrigger>

    <StyledMenu className="nkf-el-menu" sideOffset={props.sideOffset ?? 8}>
      {store.user_lists.map((list, i) => {
        return <AnimeListButton
          id={list.id}
          animeId={props.animeId}
          title={list.name}
          icon={list.icon}
          key={`nkf-el--${id}-menu_item--${i}`}
        />;
      })}
    </StyledMenu>
  </StyledMenuRoot>;
};

export default EditListsAnimeFeature;



type IAnimeListButtonProps = {
  id: string
  animeId: string
  icon: ReactNode
  title: string
}

/** @scss nkf-el-menu-button */
const AnimeListButton: FC<IAnimeListButtonProps> = (props) => {
  const store = useUIStore();

  const checked = useMemo(() => {
    return Boolean(store.user_lists.find(el => el.id === props.id)?.anime_ids.includes(props.animeId));
  }, [store.user_lists]);

  const onClick = () => store.toggle_user_list_anime(props.id, props.animeId);



  return <StyledButton size="sm" color="default" className="nkf-el-menu-button" {...{ onClick }}>
    <StyledCheckbox as="div" useImperativeState className="nkf-el-menu_checkbox" {...{ checked }}>
      <div className="nkf-el-menu-button-content">
        <span className="nkf-el-menu-button_icon">
          {props.icon}
        </span>

        <TextMD text={props.title} />
      </div>
    </StyledCheckbox>
  </StyledButton>;
};