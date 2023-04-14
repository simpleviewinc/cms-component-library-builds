import { useState, useRef, useEffect, useCallback } from 'react';

export type ExpanderReturn<T> = {
	ref: React.RefObject<T> | undefined;
	open: boolean;
	height: string | number | undefined;
	handleExpanderClick: (setValue?: undefined | boolean) => void;
};

export default function useExpander<T extends HTMLElement>(
	defaultOpen = false,
	setOpenCallback: ReturnType<typeof useCallback> = (
		_open: boolean,
	) => {},
): ExpanderReturn<T> {
	const [open, setOpen] = useState<boolean>(defaultOpen);
	const [height, setHeight] = useState<number | undefined>(0);
	const ref = useRef<T>(null);

	useEffect(() => {
		if (ref) {
			setHeight(ref.current?.offsetHeight);
		}
	}, [ref]);

	const handleExpanderClick = useCallback(
		(setValue: undefined | boolean = undefined) => {
			if (typeof setValue === 'boolean') {
				setOpenCallback(setValue);
				setOpen(setValue);
				return;
			}

			setOpen((_open) => {
				setOpenCallback(!_open);

				return !_open;
			});
		},
		[setOpenCallback],
	);

	return { ref, open, height, handleExpanderClick };
}
