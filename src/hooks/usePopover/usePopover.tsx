import React, {
	useRef,
	CSSProperties,
	useState,
	useEffect,
	useId,
	AriaAttributes,
	HTMLAttributes,
} from 'react';
import { debounce } from 'lodash';

export type PopoverPlacementRelative = {
	anchor: 'relative';
	position: 'top' | 'bottom' | 'left' | 'right';
};

export type PopoverPlacementViewport = {
	anchor: 'viewport';
	position: 'top' | 'bottom' | 'left' | 'right' | 'center';
};

export type PopoverPlacement = NonNullable<
	PopoverPlacementRelative | PopoverPlacementViewport
> & {
	breakpoint?: number;
	gap?: number;
	alignment: 'start' | 'center' | 'end';
};

export type PopoverArgs = {
	placement?: PopoverPlacement | PopoverPlacement[];
	position?: 'top' | 'bottom' | 'left' | 'right';
	alignment?: 'start' | 'center' | 'end';
	gap?: number;
	dismiss?: 'manual' | 'auto';
};

// function sortPlacements(placement: PopoverPlacement[]) {
// 	let newPlacements: PopoverPlacement[] = [];
// 	if (Array.isArray(placement)) {
// 		newPlacements = [...placement];
// 	} else {
// 		newPlacements.push(placement);
// 	}

// 	newPlacements = newPlacements.sort((a, b) => {
// 		if (!a.breakpoint) {
// 			return -1;
// 		}
// 		if (!b.breakpoint) {
// 			return 1;
// 		}
// 		return a.breakpoint - b.breakpoint;
// 	});

// 	return newPlacements;
// }

async function waitForAnimationFrame() {
	return new Promise((resolve, reject) => {
		try {
			requestAnimationFrame(resolve);
		} catch (e) {
			reject();
		}
	});
}

export default function usePopover<K, T>({
	// placement = [
	// 	{
	// 		anchor: 'viewport',
	// 		position: 'center',
	// 		alignment: 'center',
	// 		breakpoint: 768,
	// 		gap: 5,
	// 	},
	// 	{
	// 		anchor: 'relative',
	// 		position: 'bottom',
	// 		alignment: 'center',
	// 		gap: 5,
	// 	},
	// ],
	position = 'bottom',
	gap = 5,
	alignment = 'center',
	dismiss = 'auto',
}: PopoverArgs = {}): [
	HTMLAttributes<K>,
	HTMLAttributes<T>,
	React.FC,
	string,
] {
	const triggerRef = useRef<T>(null);
	const wrapperRef = useRef<K>(null);
	const role: AriaAttributes['aria-haspopup'] = 'dialog';
	const id = useId();
	const prefixedId = `popover-${id}`;
	const selector = `:where(#${prefixedId.replaceAll(':', '\\:')})`;

	const [styles, setStyles] = useState<string>('');
	const [isOpen, setToggle] = useState(false);
	const [anchor, setAnchor] = useState<CSSProperties>({});
	// Trigger state change from resize event
	const [resize, setResize] = useState(false);

	useEffect(() => {
		if (!wrapperRef.current || !triggerRef.current) {
			return undefined;
		}

		const wrapperElem = wrapperRef?.current as unknown as Element;

		function handleResize() {
			if (wrapperElem?.matches(':popover-open')) {
				setResize((prev) => !prev);
			}
		}
		function handleToggle() {
			setToggle((prev) => !prev);
		}

		wrapperElem?.addEventListener('beforetoggle', handleToggle);

		const debounceResize = debounce(handleResize, 100);
		['resize', 'orientationchange'].forEach((event) =>
			window.addEventListener(event, debounceResize),
		);

		return () => {
			window.removeEventListener('beforetoggle', handleToggle);
			['resize', 'orientationchange'].forEach((event) =>
				window.removeEventListener(event, debounceResize),
			);
		};
	}, []);

	useEffect(() => {
		if (!wrapperRef.current || !triggerRef.current) {
			return;
		}

		async function setPopoverPosition(
			trigger: React.RefObject<T>,
			wrapper: React.RefObject<K>,
			gapSpace: number,
		): Promise<void> {
			await waitForAnimationFrame();

			const triggerElem = trigger?.current as Element;
			const wrapperElem = wrapper?.current as Element;

			const tr = triggerElem?.getBoundingClientRect();
			const wr = wrapperElem?.getBoundingClientRect();

			const scroll = window.scrollY;

			if (!tr || !wr) {
				return;
			}

			const alignPositions = {
				start: {
					horizontal: tr.left,
					vertical: tr.top,
				},
				center: {
					horizontal: tr.left - wr.width / 2 + tr.width / 2,
					vertical:
						tr.top - wr.height / 2 + tr.height / 2 + scroll,
				},
				end: {
					horizontal: tr.right - wr.width,
					vertical: tr.bottom - wr.height,
				},
			};

			switch (position) {
				case 'top':
					setStyles(
						`${selector} { inset-block-start: ${
							tr.y - wr.height - gapSpace + scroll
						}px; inset-inline-start: ${
							alignPositions[alignment].horizontal
						}px; }`,
					);
					break;
				case 'bottom':
					setStyles(
						`${selector} { inset-block-start: ${
							tr.bottom + gapSpace + scroll
						}px; inset-inline-start: ${
							alignPositions[alignment].horizontal
						}px; }`,
					);
					break;
				case 'left':
					setStyles(
						`${selector} { inset-block-start: ${
							alignPositions[alignment].vertical
						}px; inset-inline-start: ${
							tr.left - wr.width - gapSpace
						}px; }`,
					);
					break;
				case 'right':
					setStyles(
						`${selector} { inset-block-start: ${
							alignPositions[alignment].vertical
						}px; inset-inline-start: ${
							tr.right + gapSpace
						}px; }`,
					);
					break;
				default:
					setStyles('');
			}
		}

		if (isOpen) {
			(async () => {
				await setPopoverPosition(triggerRef, wrapperRef, gap);
				setAnchor((prev) => ({
					...prev,
					opacity: 1,
				}));
			})();
		} else {
			setAnchor((prev) => ({
				...prev,
				opacity: 0,
			}));
		}
	}, [position, isOpen, gap, alignment, resize, selector]);

	const trigger: HTMLAttributes<T> = {
		ref: triggerRef,
		popovertarget: prefixedId,
		'aria-haspopup': role,
		'aria-expanded': isOpen,
	} as HTMLAttributes<T>;

	const popover: HTMLAttributes<K> = {
		popover: dismiss,
		id: prefixedId,
		className: 'popover',
		role,
		style: {
			position: 'absolute',
			zIndex: 100,
			opacity: 0,
			...anchor,
		},
		ref: wrapperRef,
	} as HTMLAttributes<K>;

	const Styles = () => <style>{styles}</style>;

	return [popover, trigger, Styles, prefixedId];
}
