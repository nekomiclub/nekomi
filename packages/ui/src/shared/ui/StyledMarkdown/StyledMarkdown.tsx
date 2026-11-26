import { FC, HTMLAttributeAnchorTarget } from 'react';
import Link from 'next/link';
import MarkdownRenderer from 'react-markdown';

import { Text2XL, Text4XL, TextMD, TextXL } from '../StyledText/StyledText';




export type IStyledMarkdownProps = {
  markdown: string

  linkTarget?: HTMLAttributeAnchorTarget
}



/**
 * Styled markdown renderer
 * 
 * @scss nkb-markdown
 */
const StyledMarkdown: FC<IStyledMarkdownProps> = (props) => {
  return <MarkdownRenderer components={{
    h1({ children }) {
      return <Text4XL tag="h1" bold fontFamily="cormorant" className="nkb-markdown--h1">
        {children}
      </Text4XL>;
    },
    h2({ children }) {
      return <Text2XL tag="h2" bold className="nkb-markdown--h2">
        {children}
      </Text2XL>;
    },
    h3({ children }) {
      return <TextXL tag="h3" bold className="nkb-markdown--h3">
        {children}
      </TextXL>;
    },
    p({ children }) {
      return <TextMD className="nkb-markdown--p">
        {children}
      </TextMD>;
    },
    strong({ children }) {
      return <TextMD tag="b" bold className="nkb-markdown--b">
        {children}
      </TextMD>;
    },
    li({ children }) {
      return <li className="!list-disc relative left-[16px] text-white nkb-markdown--li">
        <TextMD tag="span" bold className="nkb-markdown--span">
          {children}
        </TextMD>
      </li>;
    },
    a({ href, children }) {
      return <Link href={href ?? '#'} target={props.linkTarget ?? '_self'} className="nkb-markdown--a">
        <TextMD tag="span" bold color="var(--colors-brand-500)" className="nkb-markdown--span">
          {children}
        </TextMD>
      </Link>;
    }
  }}>
    {props.markdown}
  </MarkdownRenderer>;
};

export default StyledMarkdown;