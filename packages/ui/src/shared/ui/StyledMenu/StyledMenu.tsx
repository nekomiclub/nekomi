'use client';

import { FC, ReactNode } from 'react';
import { Menu } from '@base-ui/react';
import { Align, Side } from '@base-ui/react/internals/useAnchorPositioning';

import cn from '#ui/shared/utilities/clsx.js';




export type IStyledMenuProps = {
  children: ReactNode

  className?: string

  /** @default 16 */
  sideOffset?: number

  /** @default start */
  align?: Align

  /** @default bottom */
  side?: Side
}



/**
 * Styled menu
 * 
 * @scss nkb-menu
 */
const StyledMenu: FC<IStyledMenuProps> = (props) => {
  return <Menu.Portal>
    <Menu.Positioner sideOffset={props.sideOffset ?? 16} align={props.align ?? 'start'} side={props.side ?? 'bottom'} className={`nkb-menu_positioner`}>
      <Menu.Popup className={cn(`nkb-menu`, props.className)}>
        {props.children}
      </Menu.Popup>
    </Menu.Positioner>
  </Menu.Portal>;
};

export default StyledMenu;