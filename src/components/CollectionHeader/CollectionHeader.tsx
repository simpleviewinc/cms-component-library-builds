import React, { forwardRef } from 'react';
import { faChevronRight } from '@fortawesome/pro-solid-svg-icons';
import ErrorBoundary from '../ErrorBoundary';
import { HeadingType, SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Link, { LinkProps } from '../Link';
import Icon, { IconProps } from '../Icon';
import { Text } from '../Text';

import styles from './CollectionHeader.module.css';

export type CollectionHeaderProps = {
	/**
	 * The title for the heading area
	 */
	title?: string;
	/**
	 * The view all button name for the heding area
	 */
	buttonName?: string;
	/**
	 * The link props for the view all button
	 */
	link?: LinkProps;
	/**
	 * The end icon for the view all button
	 */
	linkEndIcon?: IconProps;
	/**
	 * The heading of the row component
	 */
	heading?: HeadingType;
	/**
	 * Adds a horizontal separator under the heading
	 */
	separator?: boolean;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

const CollectionHeader = forwardRef<
	HTMLDivElement,
	CollectionHeaderProps
>(function CollectionHeader(
	{
		className = '',
		title: rowTitle,
		heading: rowHeading = 2,
		link: linkDetails = {
			size: 'small',
			variant: 'linkGray',
		},
		linkEndIcon: rowLinkEndIcon = {
			def: faChevronRight,
			iconSize: 'sm',
		},
		buttonName: buttonLabel = 'View All',
		separator = false,
		...otherProps
	},
	ref,
) {
	const classList = ['collection-header'];
	if (separator) {
		classList.push('with-separator');
	}

	const classes = getClasses({
		classes: [...classList, ...className.trim().split(' ')],
		cssModules: [styles],
	});

	if (!rowTitle) {
		return null;
	}

	return (
		<ErrorBoundary name='CollectionHeader'>
			<div
				ref={ref}
				className={classes}
				{...otherProps}
			>
				<Text
					className={`${styles['row-title']}`}
					as={`h${rowHeading}`}
					variant='displayXs'
					weight='semibold'
				>
					{rowTitle}
				</Text>
				{!!linkDetails.to && !!linkDetails.to.url && (
					<Link
						{...linkDetails}
						to={linkDetails.to}
						size={linkDetails.size || 'small'}
						variant={linkDetails.variant || 'linkGray'}
					>
						{buttonLabel}
						{rowLinkEndIcon && <Icon {...rowLinkEndIcon} />}
					</Link>
				)}
			</div>
		</ErrorBoundary>
	);
});

export default CollectionHeader;
