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

export type JumplistItemProps = {
	/**
	 * Title for this item
	 */
	title: string;
	/**
	 * Hides the title heading for this item
	 */
	hideTitle?: boolean;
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

/**
 * Items for use with Jumplist
 */
const JumplistItem = forwardRef<HTMLDivElement, JumplistItemProps>(
	function JumplistItem(
		{
			title,
			titleVariant = 'displayXs',
			titleWeight = 'semibold',
			hideTitle,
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

		return (
			<ErrorBoundary name='JumplistItem'>
				<div
					id={slugify(title)}
					ref={ref}
					className={classes}
					{...otherProps}
				>
					{!hideTitle && (
						<Text
							as={`h${heading}`}
							variant={titleVariant}
							weight={titleWeight}
							className={`heading ${styles.heading}`}
						>
							{title}
						</Text>
					)}
					{children}
				</div>
			</ErrorBoundary>
		);
	},
);

export default JumplistItem;
