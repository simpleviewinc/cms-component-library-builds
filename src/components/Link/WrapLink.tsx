import React, { forwardRef } from 'react';
import { SVComponentWithChildren } from '../../types/shared';
import Link, { LinkAsset } from './Link';

export type WrapLinkProps = {
	/**
	 * A `link` object. See the `Link` component for more details.
	 */
	link?: LinkAsset | null;
} & SVComponentWithChildren &
	(
		| React.HTMLAttributes<HTMLAnchorElement>
		| React.HTMLAttributes<HTMLSpanElement>
	);

/**
 * The `WrapLink` component takes an optional `link` property and, if it exists, renders an anchor (`<a>`) tag. Otherwise, it renders a `<span>` tag.
 */
const WrapLink = forwardRef<
	HTMLSpanElement | HTMLAnchorElement,
	WrapLinkProps
>(function WrapLink(
	{ children, link = undefined, className = '', ...args },
	ref,
) {
	const ariaLabel = args?.['aria-label'];
	const sanitizedArgs = { ...args };
	delete sanitizedArgs['aria-label'];

	if (link) {
		return (
			<Link
				ref={ref as React.ForwardedRef<HTMLAnchorElement>}
				className={className}
				variant='inherit'
				to={link}
				aria-label={ariaLabel}
				{...sanitizedArgs}
			>
				{children}
			</Link>
		);
	}

	return (
		<span
			ref={ref as React.ForwardedRef<HTMLSpanElement>}
			className={className}
			{...sanitizedArgs}
		>
			{children}
		</span>
	);
});

export default WrapLink;
