'use client';

import { FC, KeyboardEvent, ReactNode } from 'react';
import { Checkbox } from '@base-ui/react';
import MaterialCheckSmall from '@nekomi/icons/MaterialCheckSmall.js';
import MaterialCloseSmall from '@nekomi/icons/MaterialCloseSmall.js';

import useMixedState from '#ui/shared/hooks/useMixedState.js';
import { StateSetter } from '#ui/shared/types/types.js';
import cn from '#ui/shared/utilities/clsx.js';
import { setter, state } from '#ui/shared/utilities/utilities.js';

import { TextSM } from '../StyledText';




type IStyledCheckboxBaseProps = {
  checked?: boolean
  setChecked?: StateSetter<boolean>

  as?: 'div' | 'button'

  className?: string
  disabled?: boolean

  /** Whether to prevent button native state updating and prefer onClick */
  useImperativeState?: boolean
}

/** Either `label` or `children`, never both */
type IContentProps =
  | { label: string | number; children?: never }
  | { label?: never; children?: ReactNode }

export type IStyledCheckboxProps = IStyledCheckboxBaseProps & IContentProps



/** 
 * Styled checkbox component
 * 
 * @scss nkb-checkbox
 * @storybook ui/checkbox
 */
const StyledCheckbox: FC<IStyledCheckboxProps> = (props) => {
  const isChecked = useMixedState<boolean>(props.checked ?? false, props.setChecked);



  function onKeyDown(e: KeyboardEvent<HTMLElement>) {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      onCheckedChange(!state(isChecked));
    }
  };

  function onCheckedChange(value: boolean) {
    if (props.disabled || props.useImperativeState) return;

    setter(isChecked, value);
  }



  return <label
    className={cn(`nkb-checkbox`, state(isChecked) && 'nkb-checkbox--checked', props.disabled && 'nkb-checkbox--disabled', props.className)}
  >
    <Checkbox.Root checked={state(isChecked)} {...{ onCheckedChange, onKeyDown }}>
      <Checkbox.Indicator className={`nkb-checkbox-indicator`} keepMounted>
        <MaterialCheckSmall size={16} className="nkb-checkbox-indicator_svg nkb-checkbox-indicator_check" />
        <MaterialCloseSmall size={16} className="nkb-checkbox-indicator_svg nkb-checkbox-indicator_close" />
      </Checkbox.Indicator>
    </Checkbox.Root>

    {props.label && <TextSM text={props.label} className="nkb-checkbox_label" />}
    {props.children}
  </label>;
};

export default StyledCheckbox;