import React from 'react';



export type StateSetter<S = any> = React.Dispatch<React.SetStateAction<S>>;
export type StateTuple<T> = [T, StateSetter<T>]