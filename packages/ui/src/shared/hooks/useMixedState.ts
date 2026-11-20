'use client';

import { useEffect, useState } from 'react';

import { StateTuple } from '~/shared/types/types';
import { setterFn, state } from '~/shared/utilities/utilities';



type StateSetter<S> = React.Dispatch<React.SetStateAction<S>>;
type InitialState<S> = S | (() => S);

export default function useMixedState<S = undefined>(): [S | undefined, StateSetter<S | undefined>];
export default function useMixedState<S>(initialState: InitialState<S>): [S, StateSetter<S>];
export default function useMixedState<S>(state: S, setter?: StateSetter<S>): [S, StateSetter<S>];



/** 
 * Use mixed state hook
 * 
 * @param initialStateOrValue Initial state, can be undefined, value or function. If externalSetter not specified, will return default state
 * @param externalSetter External state setter. If specified will return external state
 */
export default function useMixedState<S>(initialStateOrValue?: InitialState<S>, externalSetter?: StateSetter<S>) {
  const isControlled = externalSetter !== undefined;

  const [state, setter] = useState<S | undefined>(initialStateOrValue);



  // Update local primitive state if external state updated without provided external setter
  useEffect(() => {
    if ((
      typeof initialStateOrValue === 'boolean'
      || typeof initialStateOrValue === 'string'
      || typeof initialStateOrValue === 'number'
    ) && externalSetter === undefined) setter(initialStateOrValue);
  }, [initialStateOrValue]);

  // Return conrolled state
  if (isControlled) return [initialStateOrValue as S, externalSetter as StateSetter<S>];

  // Return default state
  return [state, setter];
}



/** Mixed state hook adapted for tuples */
export const useMixedTupleState = <T>(initialValue: T, tuple?: StateTuple<T>) => useMixedState<T>(tuple ? state(tuple) : initialValue, tuple ? setterFn(tuple) : undefined);