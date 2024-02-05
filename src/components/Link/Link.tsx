import type { LinkProps as NextLinkProps } from 'next/dist/client/link';
import React, { forwardRef } from 'react';
import NextLink from 'next/link';

import type { SVComponentWithChildren } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from '../Button/Button.module.css';
import {
	LinkButtonStyleVariants,
	LinkButtonSizes,
} from '../../types/link-button';
import ErrorBoundary from '../ErrorBoundary';

// TODO: Add support for tracking events

export type ExternalLinkUrl = `http${string}` | `//${string}`;
export type InternalLinkUrl = `/${string}` | `#${string}`;

export type AnchorLinkAsset = {
	url: ExternalLinkUrl | InternalLinkUrl;
	target?: '_self' | '_blank' | '_parent' | '_top';
};

export type NextLinkAsset = {
	url: InternalLinkUrl;
	target?: '_self';
};

export type LinkAsset = NonNullable<AnchorLinkAsset | NextLinkAsset>;

export type AnchorProps = {
	to: AnchorLinkAsset;
	size?: keyof typeof LinkButtonSizes;
	variant?: keyof typeof LinkButtonStyleVariants;
	target?: '_self' | '_blank' | '_parent' | '_top';
	ariaLabel?: string;
	as?: never;
	replace?: never;
	scroll?: never;
	shallow?: never;
	prefetch?: never;
	passHref?: never;
	locale?: never;
} & React.HTMLAttributes<HTMLAnchorElement>;

export type CustomNextLinkProps = {
	to: NextLinkAsset;
	size?: keyof typeof LinkButtonSizes;
	variant?: keyof typeof LinkButtonStyleVariants;
	target?: '_self';
	ariaLabel?: string;
} & Omit<NextLinkProps, 'href' | 'legacyBehavior'>;

export type LinkProps = NonNullable<CustomNextLinkProps | AnchorProps> &
	SVComponentWithChildren;

const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
	{
		children,
		to,
		size = 'medium',
		variant = 'link',
		ariaLabel,
		className = '',
		...props
	},
	ref,
) {
	const variantClass = LinkButtonStyleVariants[variant];
	const sizeClass = LinkButtonSizes[size];
	const classes = getClasses({
		classes: [
			'link',
			variantClass,
			variant === 'linkGray' ? 'gray' : '',
			sizeClass,
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	const { url } = to;
	const isExternal = url.startsWith('http') || url.startsWith('//');
	const target = props.target || to.target || '_self';

	if (target !== '_self' || isExternal) {
		return (
			<ErrorBoundary name='Link'>
				<a
					ref={ref}
					className={classes}
					href={url}
					aria-label={ariaLabel}
					target={target}
					{...props}
				>
					{children}
				</a>
			</ErrorBoundary>
		);
	}

	return (
		<ErrorBoundary name='Link'>
			<NextLink
				ref={ref}
				className={classes}
				href={url}
				role='link'
				aria-label={ariaLabel}
				legacyBehavior={false}
				{...props}
			>
				{children}
			</NextLink>
		</ErrorBoundary>
	);
});

export default Link;
