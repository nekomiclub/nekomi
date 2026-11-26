import { Meta, StoryObj } from '@storybook/nextjs-vite';

import StyledMarkdown, { IStyledMarkdownProps } from './StyledMarkdown';




const component = StyledMarkdown;



type Story = StoryObj<typeof component>

const meta: Meta<typeof component> = {
  title: 'UI/StyledMarkdown',
  component,
  tags: ['autodocs']
};

export default meta;



const args: IStyledMarkdownProps = {
  markdown: `Після здачі іспиту на звання мага першого класу тріо у складі ельфійської магині [Фрірен](https://hikka.io/character/frieren-7f706c), воїна [Штарка](https://hikka.io/characters/frieren-7f706c) та магині першого класу [Ферн](https://hikka.io/characters/fern-d723ce) отримують доступ до небезпечного Північного плато. Під час подорожі до **Еріоли** грізні супротивники змушують Штарка зіткнутися зі своїми страхами, що зміцнює його рішучість та закріплює його роль лідера загону. Тим часом Ферн продовжує цінувати дари, якими її благословило життя, кожен з яких нагадує їй про тих, хто їй дорогий. Фрірен, як і раніше вірна своїй обіцянці зрозуміти людство, знову згадує свою подорож із групою Героя та свою швидкоплинну зустріч із легендарною постаттю. Розмірковуючи про плин часу, ельфійська магиня тихо запитує себе, чи справді вона змінилася, і все ж у її маленьких, ледь помітних рішеннях проглядаються ознаки того, що вона, мабуть, стала більш людиною, ніж їй здається. Джерело [MyAnimeList](https://myanimelist.net/anime/59978)`
};

export const Playground: Story = {
  args
};