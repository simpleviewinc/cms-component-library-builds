import {
	useEffect,
	useLayoutEffect,
	Dispatch,
	SetStateAction,
	useState,
} from 'react';

/**
 * NOTE: Next.js does not have window object during SSR,
 *       so useLayoutEffect will throw an error.
 */
const useIsomorphicLayoutEffect =
	typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export default function useLocalStorage<T>({
	key,
	defaultValue,
}: {
	key: string;
	defaultValue: T;
}): [T, Dispatch<SetStateAction<T>>] {
	const [loaded, setLoaded] = useState(false);
	const [value, setValue] = useState<T>(() => {
		if (typeof defaultValue === 'function') {
			return defaultValue();
		}
		return defaultValue;
	});

	useIsomorphicLayoutEffect(() => {
		if (!loaded) {
			setLoaded(true);
			const jsonValue = localStorage.getItem(key);
			if (jsonValue != null) {
				try {
					setValue(JSON.parse(jsonValue));
				} catch (_e) {
					return undefined;
				}
			}
		} else {
			localStorage.setItem(key, JSON.stringify(value));
		}
		return undefined;
	}, [key, value, loaded]);

	return [value, setValue];
}
