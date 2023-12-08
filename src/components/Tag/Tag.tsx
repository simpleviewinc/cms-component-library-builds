import React, { forwardRef } from 'react';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import { LinkAsset, WrapLink } from '../Link';
import styles from './Tag.module.css';
import ErrorBoundary from '../ErrorBoundary';

export enum TagStyleVariants {
	sticker = 'tag-sticker',
	tag = 'tag-tag',
}

export type TagProps = {
	/**
	 * The text to display in the tag.
	 */
	title: string;
	/**
	 * The link to navigate to when the tag is clicked.
	 */
	link?: LinkAsset;
	variant?: keyof typeof TagStyleVariants;
} & SVComponent &
	React.HTMLAttributes<HTMLSpanElement>;

/**
 * The tag component is used to display a small singular piece of information.
 */
const Tag = forwardRef<HTMLDivElement, TagProps>(function Tag(
	{ title, link = null, variant = 'tag', className = '', ...props },
	ref,
) {
	const variantClass = TagStyleVariants[variant];
	const classes = getClasses({
		classes: ['tag', variantClass, ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<ErrorBoundary name='Tag'>
			<div
				ref={ref}
				className={classes}
				{...props}
			>
				<WrapLink link={link}>{title}</WrapLink>
			</div>
		</ErrorBoundary>
	);
});
export default Tag;
