import { useState, useRef, useEffect } from 'react';

export type ExpanderReturn<T> = {
	ref: React.RefObject<T> | undefined;
	open: boolean;
	height: string | number | undefined;
	handleExpanderClick: () => void;
};

export default function useExpander<T extends HTMLElement>(
	defaultOpen = false,
): ExpanderReturn<T> {
	const [open, setOpen] = useState<boolean>(defaultOpen);
	const [height, setHeight] = useState<number | undefined>(0);
	const ref = useRef<T>(null);

	useEffect(() => {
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
	}, [ref, open]);

	function handleExpanderClick() {
		setOpen(!open);
	}

	return { ref, open, height, handleExpanderClick };
}
