import { useState, useEffect, useRef } from 'react';

export type ExpanderReturn = {
	ref: React.RefObject<HTMLDivElement> | undefined;
	open: boolean;
	height: string | number | undefined;
	handleExpanderClick: () => void;
};

export default function useExpander(
	defaultOpen = false,
): ExpanderReturn {
	const [open, setOpen] = useState<boolean>(defaultOpen);
	const [height, setHeight] = useState<number>(0);
	const ref = useRef<HTMLDivElement | null>(null);
	const heightRef = useRef<number>(0);

	useEffect(() => {
		if (ref.current) {
			heightRef.current = ref.current.offsetHeight;
		}
	}, [ref]);

	useEffect(() => {
		if (!open) {
			setHeight(0);
		} else if (open && ref.current) {
			setHeight(heightRef.current);
		}
	}, [open]);

	function handleExpanderClick() {
		setOpen(!open);
	}

	return { ref, open, height, handleExpanderClick };
}
