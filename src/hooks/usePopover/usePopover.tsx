import {
	useRef,
	CSSProperties,
	useState,
	useEffect,
	useId,
	AriaAttributes,
	HTMLAttributes,
} from 'react';
import { debounce } from 'lodash';

export type PopoverArgs = {
	position?: 'top' | 'bottom' | 'left' | 'right';
	alignment?: 'start' | 'center' | 'end';
	gap?: number;
	dismiss?: 'manual' | 'auto';
};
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
	position = 'bottom',
	gap = 5,
	alignment = 'center',
	dismiss = 'manual',
}: PopoverArgs = {}): [HTMLAttributes<K>, HTMLAttributes<T>, string] {
	const triggerRef = useRef<HTMLElement>(null);
	const wrapperRef = useRef<HTMLDivElement>(null);
	const role: AriaAttributes['aria-haspopup'] = 'dialog';
	const id = useId();

	const [isOpen, setToggle] = useState(false);
	const [anchor, setAnchor] = useState<CSSProperties>({});
	// Trigger state change from resize event
	const [resize, setResize] = useState(false);

	useEffect(() => {
		if (!wrapperRef.current || !triggerRef.current) {
			return undefined;
		}

		async function handleResize() {
			if (wrapperRef?.current?.matches(':popover-open')) {
				setResize((prev) => !prev);
			}
		}
		function handleToggle() {
			setToggle((prev) => !prev);
		}

		wrapperRef.current?.addEventListener(
			'beforetoggle',
			handleToggle,
		);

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
			trigger: React.RefObject<HTMLElement>,
			wrapper: React.RefObject<HTMLElement>,
			gapSpace: number,
		): Promise<CSSProperties> {
			await waitForAnimationFrame();

			const tr = trigger?.current?.getBoundingClientRect();
			const wr = wrapper?.current?.getBoundingClientRect();

			const scroll = window.scrollY;

			if (!tr || !wr) {
				return {};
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

			let cssSettings = {};
			if (position === 'top') {
				cssSettings = {
					insetBlockStart:
						tr.y - wr.height - gapSpace + scroll,
					insetInlineStart:
						alignPositions[alignment].horizontal,
				};
			} else if (position === 'bottom') {
				cssSettings = {
					insetBlockStart: tr.bottom + gapSpace + scroll,
					insetInlineStart:
						alignPositions[alignment].horizontal,
				};
			} else if (position === 'left') {
				cssSettings = {
					insetBlockStart: alignPositions[alignment].vertical,
					insetInlineStart: tr.left - wr.width - gapSpace,
				};
			} else if (position === 'right') {
				cssSettings = {
					insetBlockStart: alignPositions[alignment].vertical,
					insetInlineStart: tr.left + tr.width + gapSpace,
				};
			}

			return cssSettings;
		}

		if (isOpen) {
			(async () => {
				const newPosition = await setPopoverPosition(
					triggerRef,
					wrapperRef,
					gap,
				);
				setAnchor((prev) => ({
					...prev,
					...newPosition,
					opacity: 1,
				}));
			})();
		} else {
			setAnchor((prev) => ({
				...prev,
				opacity: 0,
			}));
		}
	}, [position, isOpen, gap, alignment, resize]);

	const trigger: HTMLAttributes<T> = {
		ref: triggerRef,
		popovertarget: id,
		'aria-haspopup': role,
		'aria-expanded': isOpen,
	} as HTMLAttributes<T>;

	const popover: HTMLAttributes<K> = {
		popover: dismiss,
		id,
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

	return [popover, trigger, id];
}
