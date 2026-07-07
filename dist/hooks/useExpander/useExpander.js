import { useState, useRef, useEffect } from 'react';
export default function useExpander(defaultOpen = false) {
    const [open, setOpen] = useState(defaultOpen);
    const [loaded, setLoaded] = useState(defaultOpen);
    const [height, setHeight] = useState(0);
    const ref = useRef(null);
    useEffect(() => {
        if (open && !loaded) {
            setLoaded(true);
        }
        function resizeHandler() {
            if (!(ref === null || ref === void 0 ? void 0 : ref.current))
                return;
            setHeight(ref.current.offsetHeight);
        }
        resizeHandler();
        ['resize', 'orientationchange'].forEach((ev) => window.addEventListener(ev, resizeHandler));
        return () => {
            ['resize', 'orientationchange'].forEach((ev) => window.removeEventListener(ev, resizeHandler));
        };
    }, [ref, loaded, open]);
    function handleExpanderClick() {
        setOpen(!open);
    }
    return { ref, open, height, handleExpanderClick, loaded };
}
