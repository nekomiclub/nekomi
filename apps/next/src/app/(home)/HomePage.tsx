'use client';

import React, { FC } from 'react';
import { StyledText } from '@nekomi/ui/shared/ui/StyledText';
import { Text3XL } from '@nekomi/ui/shared/ui/StyledText/StyledText.jsx';




type IHomeHeadingProps = {
  glyph: string
  title: string
}

/** 
 * Home heading
 * 
 * @scss .nk-hh
 */
export const HomeHeading: FC<IHomeHeadingProps> = (props) => {
  return <div className="nk-hh">
    <div className="nk-hh-content">
      {/* Glyph */}
      <div className="nk-hh-glyph">
        <StyledText size="lg" tag="span" text={props.glyph} fontFamily="cormorant" bold color="var(--colors-brand-500)" className="nk-hh-glyph_text" />
      </div>

      {/* Title */}
      <Text3XL tag="h2" text={props.title} fontFamily="cormorant" />
    </div>
  </div>;
};