import React, {
	useRef,
	useState,
	useEffect,
	useId,
	AriaAttributes,
	HTMLAttributes,
} from 'react';
import debounce from 'lodash-es/debounce';

export type PopoverPlacementRelative = {
	anchor: 'relative';
	position?: 'top' | 'bottom' | 'left' | 'right';
	alignment?: 'start' | 'center' | 'end';
};

export type PopoverPlacementViewport = {
	anchor: 'viewport';
	block?: 'start' | 'center' | 'end' | 'relative';
	inline?: 'start' | 'center' | 'end';
};

export type PopoverPlacement = NonNullable<
	PopoverPlacementRelative | PopoverPlacementViewport
> & {
	breakpoint?: number;
	gap?: number;
};

export type PopoverArgs = {
	placement?: PopoverPlacement | PopoverPlacement[];
	dismiss?: 'manual' | 'auto';
};

function sortPlacements(
	placement: PopoverPlacement | PopoverPlacement[],
): PopoverPlacement[] {
	let newPlacements: PopoverPlacement[] = [];
	if (Array.isArray(placement)) {
		newPlacements = [...placement];
	} else {
		newPlacements.push(placement);
	}

	newPlacements = newPlacements.sort((a, b) => {
		if (!a.breakpoint) {
			return -1;
		}
		if (!b.breakpoint) {
			return 1;
		}
		return a.breakpoint - b.breakpoint;
	});

	return newPlacements;
}

const defaultStyles = ['position: absolute', 'z-index: 100'];

export default function usePopover<K, T>({
	placement = {
		anchor: 'relative',
		position: 'bottom',
		alignment: 'center',
		gap: 5,
	},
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

		const resizeEvents = ['resize', 'orientationchange', 'scroll'];

		const debounceResize = debounce(handleResize, 100);
		resizeEvents.forEach((event) =>
			window.addEventListener(event, debounceResize),
		);

		return () => {
			window.removeEventListener('beforetoggle', handleToggle);
			resizeEvents.forEach((event) =>
				window.removeEventListener(event, debounceResize),
			);
		};
	}, []);

	useEffect(() => {
		if (!wrapperRef.current || !triggerRef.current) {
			return;
		}

		requestAnimationFrame(() => {
			let baseStyles = [...defaultStyles];
			const breakpointStyles: string[] = [];
			baseStyles.push(`opacity: ${isOpen ? 1 : 0}`);

			if (isOpen) {
				const placements = sortPlacements(placement);

				placements.forEach((placementItem) => {
					const {
						anchor = 'relative',
						breakpoint,
						gap = 5,
					} = placementItem;
					const newStyles: string[] = breakpoint
						? []
						: baseStyles;

					const triggerElem =
						triggerRef?.current as unknown as Element;
					const wrapperElem =
						wrapperRef?.current as unknown as Element;

					const tr = triggerElem?.getBoundingClientRect();
					const wr = wrapperElem?.getBoundingClientRect();

					const scroll = window.scrollY;

					if (!tr || !wr) return;

					const alignPositions = {
						start: {
							horizontal: tr.left,
							vertical: tr.top,
						},
						center: {
							horizontal:
								tr.left - wr.width / 2 + tr.width / 2,
							vertical:
								tr.top -
								wr.height / 2 +
								tr.height / 2 +
								scroll,
						},
						end: {
							horizontal: tr.right - wr.width,
							vertical: tr.bottom - wr.height,
						},
					};

					if (anchor === 'viewport') {
						const {
							block = 'relative',
							inline = 'center',
						} =
							(placementItem as PopoverPlacementViewport) ||
							{};

						switch (block) {
							case 'start':
								newStyles.push(
									`inset-block-start: ${gap}px`,
									`inset-block-end: unset`,
								);
								break;
							case 'end':
								newStyles.push(
									`inset-block-start: unset`,
									`inset-block-end: ${gap}px`,
								);
								break;
							case 'center':
								newStyles.push(
									`inset-block-start: 50%`,
									`inset-block-end: unset`,
								);
								break;
							default:
								newStyles.push(
									`inset-block-start: ${
										tr.bottom + gap + scroll
									}px`,
									`inset-block-end: unset`,
								);
						}

						switch (inline) {
							case 'start':
								newStyles.push(
									`inset-inline-start: ${gap}px`,
									`inset-inline-end: unset`,
								);
								break;
							case 'end':
								newStyles.push(
									`inset-inline-start: unset`,
									`inset-inline-end: ${gap}px`,
								);
								break;
							case 'center':
							default:
								newStyles.push(
									`inset-inline-start: 50%`,
									`inset-inline-end: unset`,
								);
						}

						newStyles.push(
							`transform: translate(${
								inline === 'center' ? '-50%' : '0'
							}, ${
								block === 'center'
									? `calc(-50% + ${scroll}px)`
									: '0'
							})`,
						);
					}

					if (anchor === 'relative') {
						const {
							position = 'bottom',
							alignment = 'center',
						} =
							(placementItem as PopoverPlacementRelative) ||
							{};

						newStyles.push(
							`inset-block-end: unset`,
							`inset-inline-end: unset`,
							`transform: translate(0, 0)`,
						);

						switch (position) {
							case 'top':
								newStyles.push(
									`inset-block-start: ${
										tr.y - wr.height - gap + scroll
									}px`,
									`inset-inline-start: ${alignPositions[alignment].horizontal}px`,
								);
								break;
							case 'bottom':
								newStyles.push(
									`inset-block-start: ${
										tr.bottom + gap + scroll
									}px`,
									`inset-inline-start: ${alignPositions[alignment].horizontal}px`,
								);
								break;
							case 'left':
								newStyles.push(
									`inset-block-start: ${alignPositions[alignment].vertical}px`,
									`inset-inline-start: ${
										tr.left - wr.width - gap
									}px`,
								);
								break;
							case 'right':
								newStyles.push(
									`inset-block-start: ${alignPositions[alignment].vertical}px`,
									`inset-inline-start: ${
										tr.right + gap
									}px`,
								);
								break;
							default:
								break;
						}
					}

					if (newStyles.length) {
						if (breakpoint) {
							breakpointStyles.push(
								`@container (min-width: ${breakpoint}em) { ${selector} { ${newStyles.join(
									'; ',
								)} } }`,
							);
						} else {
							baseStyles = newStyles;
						}
					}
				});
			}

			setStyles(
				`${selector} { ${baseStyles.join(
					'; ',
				)}} ${breakpointStyles.join(' ')}`,
			);
		});
	}, [isOpen, resize, selector, placement]);

	const trigger: HTMLAttributes<T> = {
		ref: triggerRef,
		popoverTarget: prefixedId,
		'aria-haspopup': role,
		'aria-expanded': isOpen,
	} as HTMLAttributes<T>;

	const popover: HTMLAttributes<K> = {
		popover: dismiss,
		id: prefixedId,
		className: 'popover',
		role,
		ref: wrapperRef,
	} as HTMLAttributes<K>;

	const Styles = () => <style>{styles}</style>;

	return [popover, trigger, Styles, prefixedId];
}
