import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Link from '../Link';
import Icon, { IconProps } from '../Icon';
import { Text } from '../Text';
import styles from './TripBuilder.module.css';

export type TripBuilderProps = {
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
const TripBuilder = forwardRef<
	HTMLAnchorElement | HTMLDivElement,
	TripBuilderProps
>(function TripBuilder(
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
	const componentInner = (
		<>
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
				{numberOfTripBuilderItems}
			</Text>
		</>
	);

	const ariaLabel =
		otherProps?.['aria-label'] || 'go to Trip Builder page';
	const sanitizedArgs = { ...otherProps };
	delete sanitizedArgs['aria-label'];

	return (
		<ErrorBoundary name='TripBuilder'>
			{numberOfTripBuilderItems > 0 && (
				<Link
					ref={ref as React.ForwardedRef<HTMLAnchorElement>}
					to={{
						url: tripBuilderPageUrl,
					}}
					className={classes}
					aria-label={ariaLabel}
					{...sanitizedArgs}
				>
					{componentInner}
				</Link>
			)}
			{numberOfTripBuilderItems === 0 && (
				<div
					ref={ref as React.ForwardedRef<HTMLDivElement>}
					className={classes}
					aria-label='You have 0 items in your trip'
					{...sanitizedArgs}
				>
					{componentInner}
				</div>
			)}
		</ErrorBoundary>
	);
});

export default TripBuilder;
