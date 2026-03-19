import React from 'react';
import { SVComponentWithChildrenAndRef } from '../../types/shared';
import Link, { LinkAsset } from './Link';

type WrapLinkAnchorProps = {
	/**
	 * A `link` object. When provided, renders an `<a>` tag via the Link component.
	 */
	link: LinkAsset;
} & SVComponentWithChildrenAndRef<'a'>;

type WrapLinkSpanProps = {
	link?: undefined;
} & SVComponentWithChildrenAndRef<'span'>;

export type WrapLinkProps = WrapLinkAnchorProps | WrapLinkSpanProps;

/**
 * The `WrapLink` component takes an optional `link` property and, if it exists, renders an anchor (`<a>`) tag. Otherwise, it renders a `<span>` tag.
 */
const WrapLink = ({
	link,
	children,
	className = '',
	...rest
}: WrapLinkProps) => {
	if (link) {
		return (
			<Link
				to={link}
				className={className}
				variant='inherit'
				{...(rest as Omit<
					React.ComponentPropsWithRef<'a'>,
					'href' | 'target'
				>)}
			>
				{children}
			</Link>
		);
	}

	return (
		<span
			className={className}
			{...(rest as React.ComponentPropsWithRef<'span'>)}
		>
			{children}
		</span>
	);
};

export default WrapLink;
