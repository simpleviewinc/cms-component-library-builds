import { useEffect, useState } from 'react';

export default function useBoundingClientRect(
	ref: React.RefObject<HTMLElement | null>,
) {
	const [rect, setRect] = useState<DOMRect | null>(null);

	useEffect(() => {
		const listener = () => {
			if (ref.current) {
				setRect(ref.current.getBoundingClientRect());
			}
		};

		listener();

		window.addEventListener('resize', listener);
		return () => {
			window.removeEventListener('resize', listener);
		};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	return rect;
}
