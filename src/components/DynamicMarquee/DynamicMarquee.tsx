import React, { forwardRef } from 'react';
import { faChevronRight } from '@fortawesome/pro-solid-svg-icons';
import { SVComponent, HeadingType } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import { CategoryMap, DataType } from '../../types/data-types';
import Cover from '../Cover';
import CollectionHeader from '../CollectionHeader/CollectionHeader';
import Postcard from '../Postcard';
import { LinkProps } from '../Link';
import { IconProps } from '../Icon';
import ErrorBoundary from '../ErrorBoundary';
import styles from './DynamicMarquee.module.css';

export type DynamicMarqueeProps = {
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
 * Dynamic Marquee displays data as a cover and three postcards.
 */

const DynamicMarquee = forwardRef<HTMLDivElement, DynamicMarqueeProps>(
	function DynamicMarquee(
		{
			data,
			listingsCategoryMap,
			slideHeading = 3,
			heading = 2,
			headingTitle,
			headingLink,
			headingLinkEndIcon = {
				def: faChevronRight,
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
				'dynamic-marquee',
				fullwidth ? 'full-width' : 'contained-width',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		const sanitizedArr = data.slice(0, 4);

		if (data.length > 4) {
			if (
				typeof process !== 'undefined' &&
				process.env?.NODE_ENV !== 'production'
			) {
				// eslint-disable-next-line no-console
				console.warn(
					`Dynamic Marquee: Received too many slides in data. Only the first four will render.`,
				);
			}
		}
		if (data.length < 4) {
			if (
				typeof process !== 'undefined' &&
				process.env?.NODE_ENV !== 'production'
			) {
				// eslint-disable-next-line no-console
				console.warn(
					`Dynamic Marquee: Requires four slides to render but ${data.length} provided. Component will not render.`,
				);
			}
			return <div />;
		}
		return (
			<ErrorBoundary name='Dynamic Marquee'>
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
										<Postcard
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
	},
);

export default DynamicMarquee;
