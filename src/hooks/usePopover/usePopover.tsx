import React, { useRef, CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import useBoundingClientRect from '../useBoundingClientRect';

type PopoverArgs = {
	anchorBlock?: 'top' | 'bottom';
	anchorInline?: 'left' | 'right';
	gap?: number;
}

export default function usePopover(
	triggerRef: React.RefObject<HTMLElement>,
	{ anchorBlock = 'bottom', anchorInline = 'left', gap = 4 }: PopoverArgs = {}
) {
	const wrapperRef = useRef<HTMLDivElement>(null);
	const wrapperRect = useBoundingClientRect(wrapperRef);
	const {
		width: wrapperWidth = 0,
		height: wrapperHeight = 0
	} = wrapperRect || {};

	const triggerRect = useBoundingClientRect(triggerRef);
	const {
		top: triggerTop = 0,
		left: triggerLeft = 0,
		bottom: triggerBottom = 0,
		right: triggerRight = 0
	} = triggerRect || {};

	const anchor = {} as CSSProperties;
	if (anchorBlock === 'top') {
		anchor.insetBlockStart = triggerTop - gap - wrapperHeight ;
	} else {
		anchor.insetBlockStart = triggerBottom + gap;
	}

	if (anchorInline === 'left') {
		anchor.insetInlineStart = triggerLeft;
	} else {
		anchor.insetInlineStart = triggerRight - wrapperWidth;
	}

	const popover = (children: React.ReactNode) => {
		if (!triggerRect) {
			return null;
		}
		return createPortal(
			(
				<div
					ref={wrapperRef}
					className="popover"
					style={{
						position: 'absolute',
						zIndex: 100,
						...anchor
					}}
				>
				{children}
				</div>
			),
			document.body,
		);
	};

	return popover;
}
