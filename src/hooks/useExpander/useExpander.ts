import { useState, useRef, useEffect } from 'react';

export type ExpanderReturn<T> = {
	ref: React.RefObject<T> | undefined;
	open: boolean;
	height: string | number | undefined;
	handleExpanderClick: () => void;
	loaded: boolean;
};

export default function useExpander<T extends HTMLElement>(
	defaultOpen = false,
): ExpanderReturn<T | null> {
	const [open, setOpen] = useState<boolean>(defaultOpen);
	const [loaded, setLoaded] = useState<boolean>(defaultOpen);
	const [height, setHeight] = useState<number | undefined>(0);
	const ref = useRef<T>(null);

	useEffect(() => {
		if (open && !loaded) {
			setLoaded(true);
		}
		function resizeHandler() {
			if (!ref?.current) return;

			setHeight(ref.current.offsetHeight);
		}

		resizeHandler();

		['resize', 'orientationchange'].forEach((ev) =>
			window.addEventListener(ev, resizeHandler),
		);

		return () => {
			['resize', 'orientationchange'].forEach((ev) =>
				window.removeEventListener(ev, resizeHandler),
			);
		};
	}, [ref, loaded, open]);

	function handleExpanderClick() {
		setOpen(!open);
	}

	return { ref, open, height, handleExpanderClick, loaded };
}
