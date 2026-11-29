'use client';

import { FC, Fragment, useId, useMemo } from 'react';
import MaterialExpandAll from '@nekomi/icons/MaterialExpandAll.js';

import useMixedState from '#ui/shared/hooks/useMixedState.js';
import { StateSetter } from '#ui/shared/types/types.js';
import cn from '#ui/shared/utilities/clsx.js';
import { setter, state } from '#ui/shared/utilities/utilities.js';

import { StyledButton } from '../StyledButton';
import { StyledMenu, StyledMenuRoot, StyledMenuTrigger } from '../StyledMenu';
import { TextMD } from '../StyledText';


export type IStyledSelectProps = {
  options: IStyledSelectOption<string>[]

  slug?: string
  setSlug?: StateSetter<string>

  isOpen?: boolean
  setIsOpen?: StateSetter<boolean>

  /** Menu classname */
  className?: string
  disabled?: boolean

  /** Allow empty select option */
  allowEmpty?: boolean

  /**
   * Close menu on select
   * 
   * @default true
   */
  closeOnSelect?: boolean

  triggerClasname?: string
  triggerContent?: FC

  optionContent?: FC<IStyledSelectOptionContentProps>
}

export type IStyledSelectOptionContentProps = {
  option: IStyledSelectOption
}



export type IStyledSelectOption<T = string> = {
  slug: T
  title: string
}



/**
 * Styled select component
 * 
 * Will force disabled when: disabled prop specified, empty options array or options length equals 1
 * 
 * @scss nkb-select
 * @storybook UI/StyledSelect
 */
const StyledSelect: FC<IStyledSelectProps> = (props) => {
  const closeOnSelect = props.closeOnSelect ?? true;

  const id = useId();

  const selectedSlug = useMixedState(props.slug ?? '', props.setSlug);
  const isOpen = useMixedState(props.isOpen ?? false, props.setIsOpen);



  const triggerLabel = useMemo<string>(() => {
    const option = props.options.find(el => el.slug === state(selectedSlug));

    if (option) return option.title;
    if (props.options.length > 0) return '-- Обрати --';

    return 'N/A';
  }, [props.options, selectedSlug[0]]);

  const disabled = useMemo<boolean>(() => {
    return props.disabled || props.options.length <= 1;
  }, [props.disabled, props.options]);



  function changeSelectedOption(slug: string) {
    if (state(selectedSlug) === slug) {
      // Remove selected slug on unselect
      if (props.allowEmpty) setter(selectedSlug, '');
    } else {
      setter(selectedSlug, slug);
    }

    if (closeOnSelect) onOpenChange(false);
  }

  const onOpenChange = (v: boolean) => setter(isOpen, v);



  return <StyledMenuRoot open={state(isOpen)} {...{ disabled, onOpenChange }}>
    <StyledMenuTrigger className={cn(`nkb-select-trigger`, props.triggerClasname)}>
      <StyledButton as="div" size="md" color="default" className="nkb-select-trigger_button" {...{ disabled }}>
        {props.triggerContent && <props.triggerContent />}
        {!props.triggerContent && <TextMD text={triggerLabel} color={disabled ? 'var(--colors-text-muted)' : 'var(--colors-text)'} lineClamp={1} />}

        <MaterialExpandAll size={16} color="var(--colors-text-muted)" />
      </StyledButton>
    </StyledMenuTrigger>

    <StyledMenu className={cn(`nkb-select-menu`, props.className)}>
      {props.options.map((option, i) => {
        const isSelected = option.slug === state(selectedSlug);

        return <Fragment key={`nkb-select--${id}-opt--${i}`}>
          {props.optionContent && <props.optionContent option={option} />}
          {!props.optionContent && <StyledButton size="sm" color={isSelected ? 'primary' : 'default'} className={cn(`nkb-select-menu_option`, isSelected && 'nkb-select-menu_option--selected')} onClick={() => changeSelectedOption(option.slug)}>
            <TextMD text={option.title} lineClamp={1} />
          </StyledButton>}
        </Fragment>;
      })}
    </StyledMenu>
  </StyledMenuRoot>;
};

export default StyledSelect;