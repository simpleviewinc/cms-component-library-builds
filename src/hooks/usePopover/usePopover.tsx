import React, { CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import useBoundingClientRect from '../useBoundingClientRect';

type PopoverArgs = {
	anchorBlock?: 'top' | 'bottom';
	anchorInline?: 'left' | 'right';
}

export default function usePopover(
	ref: React.RefObject<HTMLElement>,
	{ anchorBlock = 'bottom', anchorInline = 'left' }: PopoverArgs
) {
	const rect = useBoundingClientRect(ref);
	const anchor = {} as CSSProperties;
	if (anchorBlock === 'top') {
		anchor.top = rect?.top;
	} else {
		anchor.bottom = rect?.bottom;
	}
	if (anchorInline === 'left') {
		anchor.left = rect?.left;
	} else {
		anchor.right = rect?.right;
	}

	const popover = (children: React.ReactNode) => {
		if (!rect) {
			return null;
		}
		return createPortal(
			(
				<div
					className="popover"
					style={{
						position: 'absolute',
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
