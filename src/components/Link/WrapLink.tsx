import React from 'react';
import { SVComponentWithChildren } from '../../types/shared';
import Link, { LinkAsset } from './Link';

export type WrapLinkProps = {
	/**
	 * A `link` object. See the `Link` component for more details.
	 */
	link?: LinkAsset | null;
	ariaLabel?: string;
} & SVComponentWithChildren;

/**
 * The `WrapLink` component takes an optional `link` property and, if it exists, renders an anchor (`<a>`) tag. Otherwise, it renders a `<span>` tag.
 */
const WrapLink = ({
	children,
	link = undefined,
	ariaLabel,
	className = '',
	...otherProps
}: WrapLinkProps) => {
	if (link) {
		return (
			<Link
				className={className}
				variant='inherit'
				to={link}
				aria-label={ariaLabel}
				{...otherProps}
			>
				{children}
			</Link>
		);
	}

	return (
		<span
			className={className}
			{...otherProps}
		>
			{children}
		</span>
	);
};

export default WrapLink;
