'use client';

import { ElementType, FC } from 'react';
import useMixedState from '#ui/shared/hooks/useMixedState.js';
import { StateSetter } from '#ui/shared/types/types.js';
import { setter, state } from '#ui/shared/utilities/utilities.js';
import { TextSM } from '../StyledText';
import { StyledIcon } from '../StyledIcon';
import cn from '#ui/shared/utilities/clsx.js';



export type IStyledCheckboxProps = {
  isChecked?: boolean
  setIsChecked?: StateSetter<boolean>

  as?: 'div' | 'button'

  label?: string
  className?: string
  disabled?: boolean
}



const StyledCheckbox: FC<IStyledCheckboxProps> = (props) => {
  const Tag: ElementType = props.as ?? 'button';

  const isChecked = useMixedState<boolean>(props.isChecked ?? false, props.setIsChecked);



  function toggle() {
    if (props.disabled) return;

    setter(isChecked, prev => !prev);
  }



  return <Tag className={cn(`nkb-checkbox`, state(isChecked) && 'nkb-checkbox--checked', props.disabled && 'nkb-checkbox--disabled')} role="checkbox" tabIndex={0} aria-checked={state(isChecked)} disabled={props.disabled} onClick={toggle}>
    <div className="nkb-checkbox_item">
      {props.disabled && <StyledIcon icon="CloseSmall" size={16} color={props.isChecked ? 'var(--colors-text)' : 'var(--colors-text-muted)'} />}
      {!props.disabled && <StyledIcon icon="CheckSmall" size={16} className="nkb-checkbox_mark" />}
    </div>

    {props.label && <TextSM text={props.label} color={!props.disabled ? 'var(--colors-text-secondary)' : 'var(--colors-text-muted)'} />}
  </Tag>;
};

export default StyledCheckbox;