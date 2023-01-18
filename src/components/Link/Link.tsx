import type { LinkProps as NextLinkProps } from 'next/dist/client/link';
import React, { forwardRef } from 'react';
import NextLink from 'next/link';

import type { SVComponentWithChildren } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './Link.module.css';

export enum LinkStyleVariants {
	primary = 'btn-primary',
	secondary = 'btn-secondary',
	tertiary = 'btn-tertiary',
	link = 'btn-link',
}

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
	variant?: keyof typeof LinkStyleVariants;
	target?: '_self' | '_blank' | '_parent' | '_top';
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
	variant?: keyof typeof LinkStyleVariants;
	target?: '_self';
} & Omit<NextLinkProps, 'href' | 'legacyBehavior'>;

export type LinkProps = NonNullable<CustomNextLinkProps | AnchorProps> &
	SVComponentWithChildren;

const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link({
	children,
	to,
	variant = 'link',
	className = '',
	...props
}: LinkProps) {
	const variantClass = LinkStyleVariants[variant];
	const classes = getClasses({
		classes: ['link', variantClass, ...className.trim().split(' ')],
		cssModules: [styles],
	});

	const { url } = to;
	const isExternal = url.startsWith('http') || url.startsWith('//');
	const target = props.target || to.target || '_self';

	if (target !== '_self' || isExternal) {
		return (
			<a
				className={classes}
				href={url}
				target={target}
				{...props}
			>
				{children}
			</a>
		);
	}

	return (
		<NextLink
			className={classes}
			href={url}
			legacyBehavior={false}
			{...props}
		>
			{children}
		</NextLink>
	);
});

export default Link;
