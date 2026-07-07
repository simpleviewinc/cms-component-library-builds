import { useState, useCallback } from 'react';
export default function useToggle(initialState = false) {
    const [state, setState] = useState(initialState);
    const toggle = useCallback(() => setState((oldState) => !oldState), []);
    return [state, toggle];
}
