import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import {
	HeadingType,
	SVComponentWithChildren,
} from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import { Text, TextProps } from '../Text';
import styles from './JumplistItem.module.css';
import { slugify } from '../../lib/urlLib';

// TODO: Delete `aria-label` and `sanitizedArgs` if not needed
// TODO: Swap `SVComponent` with `SVComponentWithChildren` if needed
// TODO: Delete all `TODO` comments in file.

export type JumplistItemProps = {
	/**
	 * Aria label attribute for screen readers
	 */
	'aria-label'?: string;
	/**
	 * Title for this item
	 */
	title: string;
	/**
	 * The heading tag level for the heading title
	 */
	heading?: HeadingType;
	/**
	 * Text style variant for title
	 */
	titleVariant?: TextProps['variant'];
	/**
	 * Text font weight for title
	 */
	titleWeight?: TextProps['weight'];
} & SVComponentWithChildren &
	React.HtmlHTMLAttributes<HTMLDivElement>;

// TODO: Describe the component below. This description acts as Storybook documentation.
/**
 *
 */
const JumplistItem = forwardRef<HTMLDivElement, JumplistItemProps>(
	function JumplistItem(
		{
			title,
			titleVariant = 'displayXs',
			titleWeight = 'semibold',
			heading = 3,
			children,
			className = '',
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: ['jumplist-item', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		const ariaLabel = otherProps?.['aria-label'];
		const sanitizedArgs = { ...otherProps };
		delete sanitizedArgs['aria-label'];

		return (
			<ErrorBoundary name='JumplistItem'>
				<div
					id={slugify(title)}
					ref={ref}
					className={classes}
					{...sanitizedArgs}
				>
					<Text
						as={`h${heading}`}
						variant={titleVariant}
						weight={titleWeight}
					>
						{title}
					</Text>
					{children}
				</div>
			</ErrorBoundary>
		);
	},
);

export default JumplistItem;
