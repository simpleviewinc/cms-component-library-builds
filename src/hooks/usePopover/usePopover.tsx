import React, {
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

function wait(amount = 20) {
	return new Promise((resolve) => setTimeout(resolve, amount));
}

export default function usePopover<T, K>({
	position = 'bottom',
	gap = 5,
	dismiss = 'manual',
}: PopoverArgs = {}): any {
	const triggerRef = useRef<HTMLElement>(null);
	const wrapperRef = useRef<HTMLDivElement>(null);
	const role: AriaAttributes['aria-haspopup'] = 'dialog';
	const id = useId();

	const [isOpen, setToggle] = useState(false);
	const [anchor, setAnchor] = useState<CSSProperties>({});

	async function setPopoverPosition(trigger: any, wrapper: any) {
		await wait(50);
		const tr = trigger?.current?.getBoundingClientRect();
		const wr = wrapper?.current?.getBoundingClientRect();
		const scroll = window.scrollY;

		let cssSettings = {};
		if (position === 'top') {
			cssSettings = {
				insetBlockStart: tr.y - wr.height - gap + scroll,
				insetInlineStart: tr.left - wr.width / 2 + tr.width / 2,
			};
		} else if (position === 'bottom') {
			cssSettings = {
				insetBlockStart: tr.bottom + gap + scroll,
				insetInlineStart: tr.left - wr.width / 2 + tr.width / 2,
			};
		} else if (position === 'left') {
			cssSettings = {
				insetBlockStart:
					tr.top - wr.height / 2 + tr.height / 2 + scroll,
				insetInlineStart: tr.left - wr.width - gap,
			};
		} else if (position === 'right') {
			cssSettings = {
				insetBlockStart:
					tr.top - wr.height / 2 + tr.height / 2 + scroll,
				insetInlineStart: tr.left + tr.width + gap,
			};
		}
		return cssSettings;
	}

	useEffect(() => {
		if (!wrapperRef.current || !triggerRef.current) {
			return;
		}
		wrapperRef.current?.addEventListener('beforetoggle', (e) => {
			console.log('beforetoggle', e.target);
			setToggle((prev) => !prev);
		});
	}, []);

	useEffect(() => {
		if (!wrapperRef.current || !triggerRef.current) {
			return;
		}
		if (isOpen) {
			(async () => {
				const position = await setPopoverPosition(
					triggerRef,
					wrapperRef,
				);
				setAnchor((prev) => ({
					...prev,
					...position,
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
		id: id,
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
