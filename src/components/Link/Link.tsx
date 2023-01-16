import type { LinkProps as NextLinkProps } from 'next/dist/client/link';
import React from 'react';
import NextLink from 'next/link';

import styles from './Link.module.css';
import type { SVComponentWithChildren } from '../types/shared';

export enum LinkButtonStyleVariants {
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
	variant?: keyof typeof LinkButtonStyleVariants;
	target?: '_self' | '_blank' | '_parent' | '_top';
	as?: never;
	replace?: never;
	scroll?: never;
	shallow?: never;
	prefetch?: never;
	passHref?: never;
	locale?: never;
	legacyBehavior?: never;
} & React.HTMLAttributes<HTMLAnchorElement>;

export type CustomNextLinkProps = {
	to: NextLinkAsset;
	variant?: keyof typeof LinkButtonStyleVariants;
	target?: '_self';
} & Omit<NextLinkProps, 'href'>;

export type LinkProps = NonNullable<CustomNextLinkProps | AnchorProps> &
	SVComponentWithChildren;

const Link = ({ children, to, ...props }: LinkProps) => {
	const { url } = to;

	const isExternal = url.startsWith('http') || url.startsWith('//');

	const target = props.target || to.target || '_self';

	if (target !== '_self' || isExternal) {
		return (
			<a
				className={styles.link}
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
			className={styles.link}
			href={url}
			{...props}
		>
			{children}
		</NextLink>
	);
};

export default Link;
