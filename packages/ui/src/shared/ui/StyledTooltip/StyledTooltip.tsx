'use client';

import { FC, ReactNode, useId } from 'react';
import { PlacesType, Tooltip } from 'react-tooltip';

import cn from '#ui/shared/utilities/clsx.js';



export type IStyledTooltipProps = {
  children: ReactNode
  content: string

  place?: PlacesType
  className?: string
}



/** 
 * Styled tooltip component
 * 
 * @scss nkb-tooltip
 * @storybook UI/StyledTooltip
 */
const StyledTooltip: FC<IStyledTooltipProps> = (props) => {
  const id = useId();

  return (
    <div data-tooltip-id={id} data-tooltip-content={props.content} className={cn(`nkb-tooltip`, props.className)}>
      <Tooltip id={id} place={props.place} className={cn('nkb-tooltip--fit')} />
      {props.children}
    </div>
  );
};

export default StyledTooltip;