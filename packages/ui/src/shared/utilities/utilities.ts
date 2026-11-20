import { StateSetter, StateTuple } from "../types/types";



/** State alias for tuples */
export const state = <T>(tuple: StateTuple<T>) => tuple[0];



/** Weak state alias for tuples. Accept optional tuple and return optional value */
export const weakState = <T>(tuple?: StateTuple<T>) => tuple?.[0];



/** State setter function alias for tuples */
export const setterFn = <T>(tuple: StateTuple<T>): StateSetter<T> => tuple[1];



/** State setter alias for tuples */
export const setter = <T>(tuple: StateTuple<T>, value: React.SetStateAction<T>) => setterFn<T>(tuple)(value);