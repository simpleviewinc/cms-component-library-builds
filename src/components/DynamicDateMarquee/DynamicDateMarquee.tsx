import React, { forwardRef } from 'react';
import { SVComponent, HeadingType } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import { CategoryMap, DataType } from '../../types/data-types';
import { getVariantType } from '../../utils/utils';
import Cover from '../Cover';
import DateTidbit from '../DateTidbit';
import CollectionHeader from '../CollectionHeader/CollectionHeader';
import { LinkProps } from '../Link';
import { IconProps } from '../Icon';
import ErrorBoundary from '../ErrorBoundary';
import styles from './DynamicDateMarquee.module.css';

export type DynamicDateMarqueeProps = {
	/**
	 * The array of objects representing the data to display.
	 */
	data: DataType[];
	/**
	 * An object with category IDs grouped into macro-categories.
	 */
	listingsCategoryMap: CategoryMap;
	/**
	 * Determines the heading tag for the slides.
	 */
	slideHeading?: HeadingType;
	/**
	 * The title for the heading area
	 */
	headingTitle?: string;
	/**
	 * The view all button name for the heding area
	 */
	headingButtonText?: string;
	/**
	 * The link props for the view all button
	 */
	headingLink?: LinkProps;
	/**
	 * The end icon for the view all button
	 */
	headingLinkEndIcon?: IconProps;
	/**
	 * The heading tag level for the heading title
	 */
	heading?: HeadingType;
	/**
	 * Remove the default max width and inline padding
	 */
	fullwidth?: boolean;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

/**
 * DynamicDateMarquee displays event data as a cover and up to four tidits.
 */

const DynamicDateMarquee = forwardRef<
	HTMLDivElement,
	DynamicDateMarqueeProps
>(function DynamicDateMarquee(
	{
		data,
		listingsCategoryMap,
		slideHeading = 3,
		heading = 2,
		headingTitle,
		headingLink,
		headingLinkEndIcon = {
			name: 'chevron-right',
			appearance: 'solid',
			iconSize: 'sm',
		},
		headingButtonText = 'View All',
		fullwidth,
		className = '',
		...otherProps
	},
	ref,
) {
	const classes = getClasses({
		classes: [
			'dynamic-date-marquee',
			fullwidth ? 'full-width' : 'contained-width',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	const sanitizedArr = data
		.reduce<DataType[]>((acc, datum) => {
			const dataType = getVariantType({
				type: datum.type,
				listingsCategoryMap,
				primaryCategory: datum.primary_cat,
			});
			if (dataType === 'event') {
				acc.push(datum);
			}
			return acc;
		}, [])
		.slice(0, 5);

	if (
		sanitizedArr.length !== data.length &&
		sanitizedArr.length === 5
	) {
		if (
			typeof process !== 'undefined' &&
			process.env?.NODE_ENV !== 'production'
		) {
			// eslint-disable-next-line no-console
			console.warn(
				`Dynamic Date Marquee: Requires data of the type 'event'. Data that does not match that type will not render.`,
			);
		}
	} else if (
		sanitizedArr.length === 0 ||
		sanitizedArr === undefined
	) {
		if (
			typeof process !== 'undefined' &&
			process.env?.NODE_ENV !== 'production'
		) {
			// eslint-disable-next-line no-console
			console.warn(
				`Dynamic Date Marquee: Requires data of the type 'event'. No events were provided. Component will not render.`,
			);
		}
		return <div />;
	}
	if (sanitizedArr.length < 5) {
		if (
			typeof process !== 'undefined' &&
			process.env?.NODE_ENV !== 'production'
		) {
			// eslint-disable-next-line no-console
			console.warn(
				`Dynamic Date Marquee: Requires five events to render - ${sanitizedArr.length} provided. Component will not render.`,
			);
		}
		return <div />;
	}
		return (
			<ErrorBoundary name='Dynamic Date Marquee'>
				<div
					ref={ref}
					className={classes}
					{...otherProps}
				>
					<CollectionHeader
						className={styles.header}
						title={headingTitle}
						heading={heading}
						link={headingLink}
						linkEndIcon={headingLinkEndIcon}
						buttonName={headingButtonText}
					/>
					<div className={styles['content-wrapper']}>
						{sanitizedArr.map(
							(datum, index) =>
								index === 0 && (
									<Cover
										className={
											styles['slide-primary']
										}
										key={datum.recid}
										heading={slideHeading}
										listingsCategoryMap={
											listingsCategoryMap
										}
										data={datum}
									/>
								),
						)}
						<div
							className={
								styles['slide-secondary-wrapper']
							}
						>
							{sanitizedArr.map(
								(datum, index) =>
									index !== 0 && (
										<DateTidbit
											className={
												styles[
													'slide-secondary'
												]
											}
											key={datum.recid}
											heading={slideHeading}
											listingsCategoryMap={
												listingsCategoryMap
											}
											data={datum}
										/>
									),
							)}
						</div>
					</div>
				</div>
			</ErrorBoundary>
		);
});

export default DynamicDateMarquee;
