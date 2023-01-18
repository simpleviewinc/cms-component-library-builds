import React, { useState, useEffect } from 'react';
import * as stringLib from '../../lib/stringLib';

export type Breakpoint = {
  breakpoint: number;
  limit: number;
}

export type TruncateTextArgs = {
  limit: number | Breakpoint[];
  useEllipsis?: boolean;
  preserveHTML?: boolean;
	ref?: React.RefObject<HTMLElement>;
}

function truncateText(str: string, limit: number, useEllipsis: boolean, preserveHTML: boolean): string {
	if (preserveHTML) {
		return stringLib.htmlSubstring(str, limit) as string;
	}

	const cleanStr = stringLib.stripHtml(str);
	return stringLib.substringOnWord(cleanStr, limit, { ellipsis: useEllipsis });
}

export default function useTruncateText(str: string, { ref, limit, useEllipsis = true, preserveHTML = false }: TruncateTextArgs) {
	const [truncatedText, setTruncatedText] = useState(str);

	useEffect((): undefined | (() => void) => {
		let shouldRunResizeObserver = false;
		let observer: ResizeObserver;
		if (typeof limit === 'number') {
			setTruncatedText(truncateText(str, limit, useEllipsis, preserveHTML));
		} else {
			// truncate text based on width of ref using ResizeObserver
			shouldRunResizeObserver = (ref && ref.current && limit.length > 0) as boolean;
			const elementRef = ref && ref.current;
			if (shouldRunResizeObserver) {
				observer = new ResizeObserver((entries) => {
					const { width } = entries[0].contentRect;
					const breakpoint = limit.find((b) => width <= b.breakpoint);
					if (breakpoint) {
						setTruncatedText(truncateText(str, breakpoint.limit, useEllipsis, preserveHTML));
					}
				});
				observer.observe(elementRef as Element);
			}
		}

		return () => {
			if (shouldRunResizeObserver) { observer.disconnect(); }
		};
	}, [str, limit, useEllipsis, preserveHTML, ref]);

	return truncatedText;
}
