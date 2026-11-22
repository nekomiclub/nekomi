/* eslint-disable react-refresh/only-export-components */

import { CSSProperties, ElementType, FC, HTMLAttributes, ReactNode } from 'react';

import cn from '#ui/shared/utilities/clsx.js';



type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never

export type StyledTextTagType = 'h1' | 'h2' | 'h3' | 'p' | 'b' | 'i' | 'span'
export type StyledTextSizeType = '4xl' | '3xl' | '2xl' | 'xl' | 'lg' | 'md' | 'sm' | 'xs'
export type StyledTextWeightType = 'inherit' | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900



type IStyledTextBaseProps = {
  tag: StyledTextTagType
  size: StyledTextSizeType

  lineClamp?: number
  color?: string
  center?: boolean

  bold?: boolean
  fontFamily?: 'manrope' | 'cormorant'
  fontWeight?: StyledTextWeightType
} & Omit<HTMLAttributes<HTMLElement>, 'color' | 'children'>

/** Either `text` or `children`, never both */
type IStyledTextContentProps =
  | { text: string | number; children?: never }
  | { text?: never; children: ReactNode }

export type IStyledTextProps = IStyledTextBaseProps & IStyledTextContentProps
export type IStyledTextTypo = DistributiveOmit<IStyledTextProps, 'tag' | 'size'> & { tag?: StyledTextTagType }



/** 
 * Generic text component
 * 
 * @scss nkb-text
 * @storybook ui/typography
 */
const StyledText: FC<IStyledTextProps> = ({
  tag,
  size,
  center,
  color,
  lineClamp,
  bold,
  fontWeight,
  text,
  children,
  className,
  style,
  fontFamily,
  ...rest
}) => {
  const Tag: ElementType = tag;
  const weight = bold ? 700 : fontWeight;
  const font = fontFamily ? `var(--font-${fontFamily})` : 'var(--font-manrope)';

  const mergedStyle = {
    fontFamily: font,
    ...(weight !== undefined && { fontWeight: weight }),
    ...(color !== undefined && { color }),
    ...(lineClamp ? { '--nkb-line-clamp': lineClamp } : null),
    ...style,
  } as CSSProperties;



  return <Tag
    {...rest}
    className={cn(
      'nkb-text',
      `nkb-text--${size}`,
      `nkb-text--${tag}`,
      center && 'nkb-text--center',
      lineClamp && 'nkb-text--clamp',
      className,
    )}
    style={mergedStyle}
  >
    {text ?? children}
  </Tag>;
};

export default StyledText;



function createStyledText(size: StyledTextSizeType, displayName: string) {
  const Component: FC<IStyledTextTypo> = (props) => (
    <StyledText {...(props as IStyledTextTypo)} tag={props.tag ?? 'p'} size={size} />
  );

  Component.displayName = displayName;

  return Component;
}



export const Text4XL = createStyledText('4xl', 'Text4XL');
export const Text3XL = createStyledText('3xl', 'Text3XL');
export const Text2XL = createStyledText('2xl', 'Text2XL');
export const TextXL = createStyledText('xl', 'TextXL');
export const TextLG = createStyledText('lg', 'TextLG');
export const TextMD = createStyledText('md', 'TextMD');
export const TextSM = createStyledText('sm', 'TextSM');
export const TextXS = createStyledText('xs', 'TextXS');