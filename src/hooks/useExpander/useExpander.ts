import { useState, useRef, useEffect } from 'react';

export type GenericHTML<T> = T & { offsetHeight: number };

export type ExpanderReturn<T> = {
	ref: React.RefObject<T> | undefined;
	open: boolean;
	height: string | number | undefined;
	handleExpanderClick: () => void;
};

export default function useExpander<T>(
	defaultOpen = false,
): ExpanderReturn<T> {
	const [open, setOpen] = useState<boolean>(defaultOpen);
	const [height, setHeight] = useState<number | undefined>(0);
	const ref = useRef<GenericHTML<T> | null>(null);

	useEffect(() => {
		if (ref) {
			setHeight(ref.current?.offsetHeight);
		}
	}, [ref]);

	function handleExpanderClick() {
		setOpen(!open);
	}

	return { ref, open, height, handleExpanderClick };
}
