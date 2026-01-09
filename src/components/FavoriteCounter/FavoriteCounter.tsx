import React, { forwardRef } from 'react';
import { faHeart } from '@fortawesome/pro-regular-svg-icons';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Link from '../Link';
import Icon, { IconProps } from '../Icon';
import { Text } from '../Text';
import styles from './FavoriteCounter.module.css';

export type FavoriteCounterProps = {
	/**
	 * The number of items the user has favorited for their trip
	 */
	numberOfFavorites?: number;
	/**
	 * An optional URL for the Favorites/Trip Builder page. Defaults to `'/tripbuilder/'`
	 */
	favoritesPageUrl?: string;
	/**
	 * An option to pass in custom icon settings to override the default outlined heart
	 */
	icon?: IconProps;
	/**
	 * Aria label attribute for screen readers. Default value is `'go to Favorites page'`
	 */
	'aria-label'?: string;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLAnchorElement | HTMLDivElement>;

/**
 * The Favorite Counter component provides a link to the Favorites page along with a count of the current number of items the user has favorited for their trip. If there are no items favorited, the link is removed.
 */
const FavoriteCounter = forwardRef<
	HTMLAnchorElement | HTMLDivElement,
	FavoriteCounterProps
>(function FavoriteCounter(
	{
		className = '',
		numberOfFavorites = 0,
		favoritesPageUrl = '/tripbuilder/',
		icon = {
			def: faHeart,
			iconSize: 'md',
			widthType: 'fixed',
		},
		...otherProps
	},
	ref,
) {
	const classes = getClasses({
		classes: ['favorite-counter', ...className.trim().split(' ')],
		cssModules: [styles],
	});
	const actualNumberOfFavorites =
		numberOfFavorites >= 0 ? numberOfFavorites : 0;

	const ariaLabel =
		otherProps?.['aria-label'] || 'go to Favorites page';
	const sanitizedArgs = { ...otherProps };
	delete sanitizedArgs['aria-label'];

	if (
		process.env.NODE_ENV !== 'production' &&
		numberOfFavorites < 0
	) {
		// eslint-disable-next-line no-console
		console.warn(
			'No negative numbers allowed. The numberOfFavorites has been set to 0',
		);
	}

	return (
		<ErrorBoundary name='FavoriteCounter'>
			<Link
				ref={ref as React.ForwardedRef<HTMLAnchorElement>}
				to={{
					url: favoritesPageUrl,
				}}
				className={classes}
				aria-label={ariaLabel}
				{...sanitizedArgs}
			>
				<Icon
					className={styles.icon}
					aria-hidden='true'
					{...icon}
				/>
				<Text
					className={styles.text}
					as='span'
					variant='textMd'
					weight='medium'
				>
					{actualNumberOfFavorites}
				</Text>
			</Link>
		</ErrorBoundary>
	);
});

export default FavoriteCounter;
