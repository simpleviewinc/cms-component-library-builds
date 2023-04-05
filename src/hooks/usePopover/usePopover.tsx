import React, { CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import useBoundingClientRect from '../useBoundingClientRect';

type PopoverArgs = {
	anchorBlock?: 'top' | 'bottom';
	anchorInline?: 'left' | 'right';
	gap?: number;
}

export default function usePopover(
	ref: React.RefObject<HTMLElement>,
	{ anchorBlock = 'bottom', anchorInline = 'left', gap = 4 }: PopoverArgs = {}
) {
	const rect = useBoundingClientRect(ref);
	const { top = 0, left = 0, bottom = 0, right = 0 } = rect || {};
	const anchor = {} as CSSProperties;
	if (anchorBlock === 'top') {
		anchor.top = top - gap;
		anchor.translate = '0 -100%';
	} else {
		anchor.top = bottom + gap;
	}

	if (anchorInline === 'left') {
		anchor.left = left;
	} else {
		anchor.left = right;
		anchor.translate = '-100%';
	}

	if (anchorInline === 'right' && anchorBlock === 'top') {
		anchor.translate = '-100% -100%';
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
