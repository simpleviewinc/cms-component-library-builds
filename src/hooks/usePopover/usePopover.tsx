import React, {
	useRef,
	useState,
	useEffect,
	useId,
	AriaAttributes,
	HTMLAttributes,
} from 'react';
import { debounce } from 'lodash';

export type PopoverPlacementRelative = {
	anchor: 'relative';
	position?: 'top' | 'bottom' | 'left' | 'right';
	alignment?: 'start' | 'center' | 'end';
};

export type PopoverPlacementViewport = {
	anchor: 'viewport';
	verticalAlign?: 'top' | 'center' | 'bottom';
	horizontalAlign?: 'start' | 'center' | 'end';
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
	placement = [
		{
			anchor: 'viewport',
			verticalAlign: 'bottom',
			horizontalAlign: 'center',
			gap: 5,
		},
		{
			anchor: 'relative',
			position: 'bottom',
			alignment: 'center',
			breakpoint: 600,
			gap: 5,
		},
	],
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

					if (anchor === 'viewport') {
						const {
							verticalAlign = 'center',
							horizontalAlign = 'center',
						} =
							(placementItem as PopoverPlacementViewport) ||
							{};

						switch (verticalAlign) {
							case 'top':
								newStyles.push(`top: ${gap}px`);
								break;
							case 'bottom':
								newStyles.push(`bottom: ${gap}px`);
								break;
							case 'center':
							default:
								newStyles.push('top: 50%');
						}

						switch (horizontalAlign) {
							case 'start':
								newStyles.push(`left: ${gap}px`);
								break;
							case 'end':
								newStyles.push(`right: ${gap}px`);
								break;
							case 'center':
							default:
								newStyles.push('left: 50%');
						}

						newStyles.push(
							`transform: translate(${
								horizontalAlign === 'center'
									? '-50%'
									: '0'
							}, ${
								verticalAlign === 'center'
									? '-50%'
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

						const triggerElem =
							triggerRef?.current as unknown as Element;
						const wrapperElem =
							wrapperRef?.current as unknown as Element;

						const tr = triggerElem?.getBoundingClientRect();
						const wr = wrapperElem?.getBoundingClientRect();

						const scroll = window.scrollY;

						if (!!tr && !!wr) {
							const alignPositions = {
								start: {
									horizontal: tr.left,
									vertical: tr.top,
								},
								center: {
									horizontal:
										tr.left -
										wr.width / 2 +
										tr.width / 2,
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

							switch (position) {
								case 'top':
									baseStyles.push(
										`inset-block-start: ${
											tr.y -
											wr.height -
											gap +
											scroll
										}px`,
										`inset-inline-start: ${alignPositions[alignment].horizontal}px`,
									);
									break;
								case 'bottom':
									baseStyles.push(
										`inset-block-start: ${
											tr.bottom + gap + scroll
										}px`,
										`inset-inline-start: ${alignPositions[alignment].horizontal}px`,
									);
									break;
								case 'left':
									baseStyles.push(
										`inset-block-start: ${alignPositions[alignment].vertical}px`,
										`inset-inline-start: ${
											tr.left - wr.width - gap
										}px`,
									);
									break;
								case 'right':
									baseStyles.push(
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
					}

					if (newStyles.length) {
						if (breakpoint) {
							breakpointStyles.push(
								`@media (min-width: ${breakpoint}px) { ${selector}: { ${newStyles.join(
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
		popovertarget: prefixedId,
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
