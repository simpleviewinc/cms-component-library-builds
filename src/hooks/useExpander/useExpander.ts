import { useState, useRef } from 'react';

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

	function handleExpanderClick() {
		if (open) {
			setHeight(0);
			setOpen(false);
		} else {
			setHeight(ref.current?.offsetHeight);
			setOpen(true);
		}
	}

	return { ref, open, height, handleExpanderClick };
}
