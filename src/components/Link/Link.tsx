import React, { AnchorHTMLAttributes, forwardRef } from 'react';

import type { SVComponentWithChildren } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from '../Button/Button.module.css';
import {
	LinkButtonStyleVariants,
	LinkButtonSizes,
} from '../../types/link-button';
import ErrorBoundary from '../ErrorBoundary';

// TODO: Add support for tracking events

export type LinkAsset = {
	/**
	 * The URL to link to.
	 */
	url: string;
	/**
	 * The target attribute specifies where to open the linked document.
	 */
	target?: '_self' | '_blank' | '_parent' | '_top';
};

export type LinkProps = {
	/**
	 * The `to` object specifies the URL to link to, and optionally a target that specifies where to open the linked document.
	 */
	to: LinkAsset;
	/**
	 * Sets the visual size of the Link; these sizes are shared with the `Button` component.
	 */
	size?: keyof typeof LinkButtonSizes;
	/**
	 * Set the visual style of the Link; these variants are shared with the `Button` component.
	 */
	variant?: keyof typeof LinkButtonStyleVariants;
	/**
	 * The target attribute specifies where to open the linked document, overriding the `target` key in the `to` object.
	 */
	target?: '_self' | '_blank' | '_parent' | '_top';
} & Omit<
	Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>,
	'target'
> &
	SVComponentWithChildren;

/**
 * The Link component is used to trigger an action or event where the primary intention is navigation.
 *
 * The `target` property can be specified in two places, either as a property of the `to` object, or
 * as a prop on the Link component itself. If both are specified, the `to` object is ignored.
 * This way, you can override the target without modifing the `to` object.
 */
const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
	{
		children,
		to,
		size = 'medium',
		variant = 'link',
		className = '',
		/* eslint-disable @typescript-eslint/no-unused-vars */
		// @ts-expect-error not in type, desctructed to avoid passing to <a>
		href,
		/* eslint-enable @typescript-eslint/no-unused-vars */
		target,
		...props
	},
	ref,
) {
	const variantClass = LinkButtonStyleVariants[variant];
	const sizeClass = LinkButtonSizes[size];
	const isButton = [
		'primary',
		'primaryWhite',
		'secondary',
		'secondaryGray',
		'secondaryWhite',
	].some((linkStyle) => variant === linkStyle);
	const classes = getClasses({
		classes: [
			'link',
			variantClass,
			isButton ? 'link-btn' : '',
			variant === 'linkGray' ? 'gray' : '',
			sizeClass,
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	const { url } = to;
	const linkTarget = target || to.target || undefined;

	return (
		<ErrorBoundary name='Link'>
			<a
				ref={ref}
				className={classes}
				href={url}
				target={linkTarget}
				{...props}
			>
				{children}
			</a>
		</ErrorBoundary>
	);
});

export default Link;
