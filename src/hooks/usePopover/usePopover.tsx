import {
	useRef,
	CSSProperties,
	useState,
	useEffect,
	useId,
	AriaAttributes,
	HTMLAttributes,
} from 'react';

type PopoverArgs = {
	position?: 'top' | 'bottom' | 'left' | 'right';
	gap?: number;
	dismiss?: 'manual' | 'auto';
};

export default function usePopover<K, T>({
	position = 'bottom',
	gap = 5,
	dismiss = 'manual',
}: PopoverArgs = {}): [HTMLAttributes<K>, HTMLAttributes<T>, string] {
	const triggerRef = useRef<HTMLElement>(null);
	const wrapperRef = useRef<HTMLDivElement>(null);
	const role: AriaAttributes['aria-haspopup'] = 'dialog';
	const id = useId();

	const [isOpen, setToggle] = useState(false);
	const [anchor, setAnchor] = useState<CSSProperties>({});

	function setPopoverPosition(
		trigger: React.RefObject<HTMLElement>,
		wrapper: React.RefObject<HTMLElement>,
		gapSpace: number,
	): CSSProperties {
		const tr = trigger?.current?.getBoundingClientRect();
		const wr = wrapper?.current?.getBoundingClientRect();
		const scroll = window.scrollY;

		if (!tr || !wr) {
			return {};
		}

		let cssSettings = {};
		if (position === 'top') {
			cssSettings = {
				insetBlockStart: tr.y - wr.height - gapSpace + scroll,
				insetInlineStart: tr.left - wr.width / 2 + tr.width / 2,
			};
		} else if (position === 'bottom') {
			cssSettings = {
				insetBlockStart: tr.bottom + gapSpace + scroll,
				insetInlineStart: tr.left - wr.width / 2 + tr.width / 2,
			};
		} else if (position === 'left') {
			cssSettings = {
				insetBlockStart:
					tr.top - wr.height / 2 + tr.height / 2 + scroll,
				insetInlineStart: tr.left - wr.width - gapSpace,
			};
		} else if (position === 'right') {
			cssSettings = {
				insetBlockStart:
					tr.top - wr.height / 2 + tr.height / 2 + scroll,
				insetInlineStart: tr.left + tr.width + gapSpace,
			};
		}

		requestAnimationFrame(() => {
			setPopoverPosition(trigger, wrapper, gap);
		});
		return cssSettings;
	}

	useEffect(() => {
		if (!wrapperRef.current || !triggerRef.current) {
			return;
		}
		wrapperRef.current?.addEventListener('beforetoggle', () => {
			setToggle((prev) => !prev);
		});
	}, []);

	useEffect(() => {
		if (!wrapperRef.current || !triggerRef.current) {
			return;
		}
		if (isOpen) {
			(async () => {
				const newPosition = setPopoverPosition(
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
	}, [position, isOpen, gap]);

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
