import { FC } from 'react';
import Link from 'next/link';
import MarkdownRenderer from 'react-markdown';

import { Text2XL, Text4XL, TextMD, TextXL } from '../StyledText/StyledText';




export type IStyledMarkdownProps = {
  markdown: string
}



const StyledMarkdown: FC<IStyledMarkdownProps> = (props) => {
  return <MarkdownRenderer components={{
    h1({ children }) {
      return <Text4XL tag="h1" bold fontFamily="cormorant">
        {children}
      </Text4XL>;
    },
    h2({ children }) {
      return <Text2XL tag="h2" bold>
        {children}
      </Text2XL>;
    },
    h3({ children }) {
      return <TextXL tag="h3" bold>
        {children}
      </TextXL>;
    },
    p({ children }) {
      return <TextMD>
        {children}
      </TextMD>;
    },
    strong({ children }) {
      return <TextMD tag="b" bold>
        {children}
      </TextMD>;
    },
    li({ children }) {
      return <li className="!list-disc relative left-[16px] text-white">
        <TextMD tag="span" bold>
          {children}
        </TextMD>
      </li>;
    },
    a({ href, children }) {
      return <Link href={href ?? '#'}>
        <TextMD tag="span" bold color="var(--colors-brand-500)">
          {children}
        </TextMD>
      </Link>;
    }
  }}>
    {props.markdown}
  </MarkdownRenderer>;
};

export default StyledMarkdown;