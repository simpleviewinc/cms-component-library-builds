import { useEffect, useLayoutEffect, useState, useCallback, useRef, } from 'react';
/**
 * NOTE: window does not exist during SSR,
 *       so useLayoutEffect will throw an error.
 */
const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;
export default function useLocalStorage({ key, defaultValue, }) {
    const [loaded, setLoaded] = useState(false);
    const [value, setValue] = useState(defaultValue);
    // Initial load
    useIsomorphicLayoutEffect(() => {
        var _a;
        if (!loaded) {
            setLoaded(true);
            const jsonValue = localStorage.getItem(key);
            if (jsonValue != null) {
                try {
                    setValue(JSON.parse(jsonValue));
                }
                catch (err) {
                    if (typeof process !== 'undefined' &&
                        ((_a = process.env) === null || _a === void 0 ? void 0 : _a.NODE_ENV) !== 'production') {
                        // eslint-disable-next-line no-console
                        console.error(err);
                    }
                }
            }
        }
    }, [key, loaded]);
    // Handle storage changes
    const onLocalStorageChange = useCallback((e) => {
        var _a;
        if (e.key === key && !!e.newValue) {
            try {
                const newVal = JSON.parse(e.newValue);
                const curJSON = JSON.stringify(value);
                if (e.newValue !== curJSON) {
                    setValue(newVal);
                }
            }
            catch (err) {
                if (typeof process !== 'undefined' &&
                    ((_a = process.env) === null || _a === void 0 ? void 0 : _a.NODE_ENV) !== 'production') {
                    // eslint-disable-next-line no-console
                    console.error(err);
                }
            }
        }
    }, [key, value]);
    // Sync states
    const prevValue = useRef(JSON.stringify(value));
    useEffect(() => {
        const last = prevValue.current;
        const next = JSON.stringify(value);
        if (last !== next) {
            localStorage.setItem(key, JSON.stringify(value));
            prevValue.current = JSON.stringify(value);
        }
        if (typeof window === 'undefined')
            return () => { };
        window.addEventListener('storage', onLocalStorageChange);
        if (last !== next) {
            // Force a resync for all instances in the same tab,
            // the `storage` event only fires when a change is detected
            // from another tab.
            window.dispatchEvent(new StorageEvent('storage', {
                key,
                newValue: JSON.stringify(value),
            }));
        }
        return () => {
            window.removeEventListener('storage', onLocalStorageChange);
        };
    }, [key, onLocalStorageChange, value, prevValue]);
    return [value, setValue];
}
