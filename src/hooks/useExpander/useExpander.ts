import { useState, useRef, useEffect } from 'react';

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
	const [height, setHeight] = useState<number | undefined>(0);
	const ref = useRef<HTMLDivElement | null>(null);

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
