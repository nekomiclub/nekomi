'use client'

import 'ldrs/react/Ring.css';

import { ElementType, FC, HTMLAttributes, KeyboardEvent, MouseEvent, ReactNode } from 'react';
import { Ring } from 'ldrs/react';

import cn from '#ui/shared/utilities/clsx.js';

import { StyledText } from '../StyledText';



export type StyledButtonSizeType = 'md' | 'sm'

type IStyledButtonBaseProps = {
  size: StyledButtonSizeType
  color: 'default' | 'primary' | 'secondary' | 'transparent' | 'inline'

  iconLeading?: ReactNode
  iconTrailing?: ReactNode

  as?: 'div' | 'button'
  type?: 'submit' | 'reset' | 'button'

  loading?: boolean
  disabled?: boolean

  icon?: boolean
  keybind?: boolean

  onClick?(e: MouseEvent<HTMLElement> | KeyboardEvent<HTMLElement>): void
} & Omit<HTMLAttributes<HTMLElement>, 'onClick'>

/** Either `label` or `children`, never both */
type IContentProps =
  | { label: string | number; children?: never }
  | { label?: never; children?: ReactNode }

export type IStyledButtonProps = IStyledButtonBaseProps & IContentProps



/**
 * Styled button
 * 
 * @scss nkb-button
 * @storybook ui/button
 */
const StyledButton: FC<IStyledButtonProps> = ({
  as,
  disabled,
  loading,
  type = 'button',
  className,
  size,
  color,
  label,
  children,
  icon,
  iconLeading,
  iconTrailing,
  keybind,
  onClick: _evOnClick,
  onKeyDown: _evOnKeyDown,
  ...rest
}) => {
  const Tag: ElementType = as ?? 'button';
  const inactive = disabled || loading;



  function onKeyDown(e: KeyboardEvent<HTMLElement>) {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();

      onClick(e);
    }
  };

  function onClick(e: MouseEvent<HTMLElement> | KeyboardEvent<HTMLElement>) {
    if (inactive) return;

    if (_evOnClick) _evOnClick(e);
  }



  return <Tag
    {...rest}
    {...{ onClick, onKeyDown, type }}
    role="button"
    tabIndex={inactive ? -1 : 0}
    aria-disabled={inactive}
    aria-busy={loading}
    className={cn(`nkb-button nkb-button--${size} nkb-button--${color}`, disabled && 'nkb-button--disabled', loading && 'nkb-button--loading', icon && 'nkb-button--icon', inactive && 'nkb-button--inactive', keybind && 'nkb-button--keybind', className)}
  >
    {/* Icon leading */}
    {!keybind && iconLeading && <span className="nkb-button-icon nkb-button-icon_leading">
      {iconLeading}
    </span>}

    {/* Content */}
    {!icon && <>
      {label && <StyledText tag="p" className="nkb-button_label" bold {...{ text: label, size }} />}
      {children}
    </>}

    {/* Icon trailing */}
    {!icon && !keybind && iconTrailing && <span className="nkb-button-icon nkb-button-icon_trailing">
      {iconTrailing}
    </span>}

    {/* Loading overlay */}
    <div className="nkb-button--loading-overlay">
      {loading && <Ring
        size="15"
        stroke="3"
        bgOpacity="0"
        speed="2"
        color="#fff"
      />}
    </div>
  </Tag>;
};

export default StyledButton;