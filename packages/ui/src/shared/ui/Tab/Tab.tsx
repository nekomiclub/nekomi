import { FC, ReactNode } from 'react';

import useMixedState from '#ui/shared/hooks/useMixedState.js';
import { StateSetter } from '#ui/shared/types/types.js';
import cn from '#ui/shared/utilities/clsx.js';
import { setter, state } from '#ui/shared/utilities/utilities.js';

import { StyledButton } from '../StyledButton';
import { StyledButtonSizeType } from '../StyledButton/StyledButton';



export type ITabProps = {
  label: string
  size: StyledButtonSizeType

  isActive?: boolean
  setIsActive?: StateSetter<boolean>

  onClick?(newState: boolean): void

  iconLeading?: ReactNode
  iconTrailing?: ReactNode

  disabled?: boolean
  as?: 'div' | 'button'

  /** Whether to prevent button native state updating and prefer onClick */
  useImperativeState?: boolean

  className?: string
}



/** 
 * Tab
 * 
 * @scss nkb-tab
 * @storybook ui/tab
 */
const Tab: FC<ITabProps> = (props) => {
  const isActive = useMixedState(props.isActive ?? false, props.setIsActive);

  const toggle = () => {
    const newState = !state(isActive);

    if (props.onClick) props.onClick(newState);
    if (props.useImperativeState) return;

    setter(isActive, newState);
  };



  return <StyledButton
    size={props.size}
    label={props.label}
    color="transparent"
    className={cn(`nkb-tab`, state(isActive) && 'nkb-tab--active', props.className)}
    aria-checked={state(isActive)}
    onClick={toggle}
    iconLeading={props.iconLeading}
    iconTrailing={props.iconTrailing}
    as={props.as}
  />;
};

export default Tab;