import React, {
	useRef,
	CSSProperties,
	useLayoutEffect,
	useState,
	useEffect,
	HTMLAttributes,
	useId,
} from 'react';
import { createPortal } from 'react-dom';
import useBoundingClientRect from '../useBoundingClientRect';
import useToggle from '../useToggle';
import { wrap } from 'cheerio/lib/api/manipulation';
import { set } from 'date-fns';
import { is } from 'cheerio/lib/api/traversing';
import { event } from '../../utils/test-data';
import { el } from 'date-fns/locale';

type PopoverArgs = {
	position?: 'top' | 'bottom' | 'left' | 'right';
	gap?: number;
};

function wait(amount = 50) {
	return new Promise((resolve) => setTimeout(resolve, amount));
}

export default function usePopover<T>({
	position = 'top',
	gap = 4,
}: PopoverArgs = {}): any {
	const triggerRef = useRef<HTMLElement>(null);
	const wrapperRef = useRef<HTMLDivElement>(null);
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

	// when position changes, we need to reposition the popover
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
	}, [position, isOpen]);

	const trigger: any = {
		ref: triggerRef,
		popovertarget: id,
	};

	const popover: any = {
		popover: 'true',
		id: id,
		className: 'popover',
		style: {
			position: 'absolute',
			zIndex: 100,
			opacity: 0,
			...anchor,
		},
		ref: wrapperRef,
	};

	return [popover, trigger, id];
}
