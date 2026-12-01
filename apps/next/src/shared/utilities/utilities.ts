import { StateSetter, StateTuple } from '../types/types';



/** Transform timestamp to date
 * @returns DD Month YYYY (if not current)
*/
export function timestampToDayMonth(timestamp: number) {
  const month = new Date(timestamp).getMonth();
  const months: string[] = [
    'січня',
    'лютого',
    'березня',
    'квітня',
    'травня',
    'червня',
    'липня',
    'серпня',
    'вересня',
    'жовтня',
    'листопада',
    'грудня'
  ];
  const localizedMonth = months[month];
  const day = String(new Date(timestamp).getDate()).padStart(2, '0');
  const year = new Date(timestamp).getFullYear();

  return `${day} ${localizedMonth}${getUTC().year !== year ? ` ${year}` : ''}`;
}



/** Get random number in range */
export const randomNumber = (min: number, max: number) => Math.floor(min + Math.random() * (max + 1 - min));



/** Word declination
 * @example
 * wordDeclination(1, ['чашка', 'чашки', 'чашок']) => чашка
 * wordDeclination(2, ['чашка', 'чашки', 'чашок']) => чашки
 */
export function wordDeclination(number: number, words_arr: string[]) {
  number = Math.abs(number);
  if (Number.isInteger(number)) {
    let options = [2, 0, 1, 1, 1, 2];
    return words_arr[(number % 100 > 4 && number % 100 < 20) ? 2 : options[(number % 10 < 5) ? number % 10 : 5]];
  }
  return words_arr[1];
}



/**
 * Get UTC date
 *
 * @param ts ISO/UTC string, timestamp or Date
 */
export function getUTC(ts?: string | number | Date) {
  const now = new Date(ts ?? new Date());

  const year = now.getUTCFullYear();
  const month = String(now.getUTCMonth()).padStart(2, '0');
  const date = String(now.getUTCDate()).padStart(2, '0');
  const weekDay = now.getUTCDay();
  const hrs = String(now.getUTCHours()).padStart(2, '0');
  const mins = String(now.getUTCMinutes()).padStart(2, '0');
  const secs = String(now.getUTCSeconds()).padStart(2, '0');
  const ms = String(now.getUTCMilliseconds()).padStart(4, '0');

  return {
    year,
    month: +month,
    date: +date,
    weekDay,
    hrs: +hrs,
    mins: +mins,
    secs: +secs,
    ms: +ms,
    timestamp: now.getTime(),
    fulldate: `${date}.${String(+month + 1).padStart(2, '0')}.${year}`,
    time: `${hrs}:${mins}:${secs}`,

    /** Stringified values (with pads) */
    str: { month, hrs, mins, secs, ms },

    ISO: now.toISOString(),
  };
}



/** Wether provided array is empty */
export const isEmpty = (arr?: any[]) => Boolean(arr?.length === 0);



/** Ensure that provided array is array and has items in it */
export const hasItems = <T>(arr?: T[]): arr is T[] => Array.isArray(arr) && arr.length > 0;



type FilterStringsInputType = string | number | boolean | undefined | null

/** Filter nullish strings */
export const filterStrings = (...values: FilterStringsInputType[]) => values.filter(Boolean);



/** Join strings with space & filter nullish */
export const joinStrings = (...values: FilterStringsInputType[]) => filterStrings(...values).join(' ');



/** State alias for tuples */
export const state = <T>(tuple: StateTuple<T>) => tuple[0];



/** Weak state alias for tuples. Accept optional tuple and return optional value */
export const weakState = <T>(tuple?: StateTuple<T>) => tuple?.[0];



/** State setter function alias for tuples */
export const setterFn = <T>(tuple: StateTuple<T>): StateSetter<T> => tuple[1];



/** State setter alias for tuples */
export const setter = <T>(tuple: StateTuple<T>, value: React.SetStateAction<T>) => setterFn<T>(tuple)(value);



/** Await specified ammount of time */
export const sleep = (ms: number) => new Promise(res => setTimeout(() => {
  res(1);
}, ms));



export function stripMarkdown(text: string): string {
  return text
    // Remove code blocks
    .replace(/```[\s\S]*?```/g, '')
    // Remove inline code
    .replace(/`([^`]+)`/g, '$1')
    // Remove images
    .replace(/!\[.*?\]\(.*?\)/g, '')
    // Remove links but keep text
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1')
    // Remove headings
    .replace(/^#{1,6}\s+/gm, '')
    // Remove bold & italic
    .replace(/(\*\*|__)(.*?)\1/g, '$2')
    .replace(/(\*|_)(.*?)\1/g, '$2')
    // Remove strikethrough
    .replace(/~~(.*?)~~/g, '$1')
    // Remove blockquotes
    .replace(/^>\s+/gm, '')
    // Remove horizontal rules
    .replace(/^(-{3,}|\*{3,}|_{3,})$/gm, '')
    // Remove unordered/ordered list markers
    .replace(/^(\s*[-+*]|\s*\d+\.)\s+/gm, '')
    // Remove extra newlines
    .replace(/\n{2,}/g, '\n')
    .trim();
}