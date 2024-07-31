import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Link from '../Link';
import Icon, { IconProps } from '../Icon';
import { Text } from '../Text';
import styles from './TripBuilderCounter.module.css';

export type TripBuilderCounterProps = {
	/**
	 * The number of items the user has favorited for their trip
	 */
	numberOfTripBuilderItems?: number;
	/**
	 * An optional URL for the Trip Builder page. Defaults to `'/tripbuilder/'`
	 */
	tripBuilderPageUrl?: string;
	/**
	 * An option to pass in custom icon settings to override the default outlined heart
	 */
	icon?: IconProps;
	/**
	 * Aria label attribute for screen readers. Default value is `'go to Trip Builder page'`
	 */
	'aria-label'?: string;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLAnchorElement | HTMLDivElement>;

/**
 * The Trip Builder component provides a link to the Trip Builder page along with a count of the current number of items the user has favorited for their trip. If there are no items favorited, the link is removed.
 */
const TripBuilderCounter = forwardRef<
	HTMLAnchorElement | HTMLDivElement,
	TripBuilderCounterProps
>(function TripBuilderCounter(
	{
		className = '',
		numberOfTripBuilderItems = 0,
		tripBuilderPageUrl = '/tripbuilder/',
		icon = {
			name: 'heart',
			appearance: 'regular',
			iconSize: 'md',
			widthType: 'fixed',
		},
		...otherProps
	},
	ref,
) {
	const classes = getClasses({
		classes: [
			'trip-builder-counter',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});
	const actualNumberOfTripBuilderItems =
		numberOfTripBuilderItems >= 0 ? numberOfTripBuilderItems : 0;

	const ariaLabel =
		otherProps?.['aria-label'] || 'go to Trip Builder page';
	const sanitizedArgs = { ...otherProps };
	delete sanitizedArgs['aria-label'];

	if (
		process.env.NODE_ENV !== 'production' &&
		numberOfTripBuilderItems < 0
	) {
		// eslint-disable-next-line no-console
		console.warn(
			'No negative numbers allowed. The numberOfTripBuilderItems has been set to 0',
		);
	}

	return (
		<ErrorBoundary name='TripBuilderCounter'>
			<Link
				ref={ref as React.ForwardedRef<HTMLAnchorElement>}
				to={{
					url: tripBuilderPageUrl,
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
					{actualNumberOfTripBuilderItems}
				</Text>
			</Link>
		</ErrorBoundary>
	);
});

export default TripBuilderCounter;
