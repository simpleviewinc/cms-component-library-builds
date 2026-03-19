import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import { LinkAsset, WrapLink } from '../Link';
import ErrorBoundary from '../ErrorBoundary';
import styles from './Tag.module.css';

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
} & SVComponentWithRef<'div'>;

/**
 * The tag component is used to display a small singular piece of information.
 */
const Tag = ({
	title,
	link = undefined,
	variant = 'tag',
	className = '',
	ref,
	...props
}: TagProps) => {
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
				<WrapLink {...(link !== undefined ? { link } : {})}>
					{title}
				</WrapLink>
			</div>
		</ErrorBoundary>
	);
};
export default Tag;
