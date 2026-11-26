'use client';

import { FC, ReactNode } from 'react';
import MaterialArrowBackIosNew from '@nekomi/icons/MaterialArrowBackIosNew.js';
import MaterialArrowForwardIos from '@nekomi/icons/MaterialArrowForwardIos.js';

import cn from '#ui/shared/utilities/clsx.js';

import { StyledButton } from '../StyledButton';
import { StyledText } from '../StyledText';



export type HeadingSizeType = 'md' | 'sm'

export type IHeadingProps = {
  glyph: string
  title: string

  /** @default "md" */
  size?: HeadingSizeType

  slidePrevDisabled?: boolean
  slideNextDisabled?: boolean

  slidePrev?(): void
  slideNext?(): void

  children?: ReactNode
  className?: string
};



/**
 * Section heading
 *
 * @scss .nkb-heading
 * @storybook ui/heading
 */
const Heading: FC<IHeadingProps> = (props) => {
  const size = props.size ?? 'md';

  return <div className={cn(`nkb-heading nkb-heading--${size}`, props.className)}>
    <div className="nkb-heading-content">
      {/* Glyph */}
      <div className="nkb-heading-glyph">
        <StyledText size="md" tag="p" text={props.glyph} fontFamily="cormorant" bold color="var(--colors-brand-500)" className="nkb-heading-glyph_text" />
      </div>

      {/* Title */}
      <StyledText size={size === 'md' ? '4xl' : '2xl'} tag="h3" text={props.title} fontFamily="cormorant" />

      {props.children}
    </div>

    {(props.slideNext || props.slidePrev) && <div className="nkb-heading-actions">
      {props.slidePrev && <StyledButton size="sm" color="inline" icon iconLeading={<MaterialArrowBackIosNew />} onClick={props.slidePrev} disabled={props.slidePrevDisabled} className="nk-hh_action" />}
      {props.slideNext && <StyledButton size="sm" color="inline" icon iconLeading={<MaterialArrowForwardIos />} onClick={props.slideNext} disabled={props.slideNextDisabled} className="nk-hh_action" />}
    </div>}
  </div>;
};

export default Heading;