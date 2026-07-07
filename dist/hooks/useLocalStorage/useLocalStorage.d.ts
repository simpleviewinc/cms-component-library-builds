import { Dispatch, SetStateAction } from 'react';
export default function useLocalStorage<T>({ key, defaultValue, }: {
    key: string;
    defaultValue: T;
}): [T, Dispatch<SetStateAction<T>>];
