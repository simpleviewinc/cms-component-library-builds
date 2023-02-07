import React, { useEffect } from 'react';

export default function useOnClickOutside(
	ref: React.RefObject<HTMLElement>,
	handler: (event: MouseEvent | TouchEvent) => void,
) {
	useEffect(() => {
		const listener = (event: MouseEvent | TouchEvent) => {
			// Do nothing if clicking ref's element or descendent elements
			if (
				!ref.current ||
				ref.current.contains(event.target as Node)
			) {
				return;
			}
			handler(event);
		};

		document.addEventListener('click', listener);
		// document.addEventListener('touchstart', listener);
		return () => {
			document.removeEventListener('click', listener);
			// document.removeEventListener('touchstart', listener);
		};
	}, [ref, handler]);
}
