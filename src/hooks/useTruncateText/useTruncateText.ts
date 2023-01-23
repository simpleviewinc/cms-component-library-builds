import { useState, useEffect } from 'react';
import * as uro from 'use-resize-observer';
import {
	htmlSubstring,
	stripHtml,
	substringOnWord,
} from '../../lib/stringLib';

const useResizeObserver = uro.default;

export type Breakpoint = {
	breakpoint?: number;
	limit: number;
};

export type TruncateTextArgs = {
	limit: number | Breakpoint[];
	useEllipsis?: boolean;
	preserveHTML?: boolean;
};

function truncateText(
	str: string,
	limit: number,
	useEllipsis: boolean,
	preserveHTML: boolean,
): string {
	if (preserveHTML) {
		return htmlSubstring(str, limit) as string;
	}

	const cleanStr = stripHtml(str);
	return substringOnWord(cleanStr, limit, { ellipsis: useEllipsis });
}

export default function useTruncateText(
	str: string,
	{
		limit,
		useEllipsis = true,
		preserveHTML = false,
	}: TruncateTextArgs,
) {
	const [truncatedText, setTruncatedText] = useState(str);
	const { ref, width = 0 } = useResizeObserver<HTMLElement>();

	useEffect(() => {
		if (typeof limit === 'number') {
			setTruncatedText(
				truncateText(str, limit, useEllipsis, preserveHTML),
			);
		} else {
			const breakpointsDesc = [...limit].reverse();
			const b = breakpointsDesc.find(
				({ breakpoint = 0 }) => width >= breakpoint,
			);
			if (b) {
				setTruncatedText(
					truncateText(
						str,
						b.limit,
						useEllipsis,
						preserveHTML,
					),
				);
			} else {
				setTruncatedText(
					truncateText(
						str,
						limit[0].limit,
						useEllipsis,
						preserveHTML,
					),
				);
			}
		}
	}, [str, limit, useEllipsis, preserveHTML, width]);

	return { truncatedText, ref };
}
