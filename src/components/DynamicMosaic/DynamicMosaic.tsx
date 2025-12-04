import React, { forwardRef } from 'react';
import { faChevronRight } from '@fortawesome/pro-solid-svg-icons';
import { SVComponent, HeadingType } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import { CategoryMap, DataType } from '../../types/data-types';
import Cover from '../Cover';
import CollectionHeader from '../CollectionHeader/CollectionHeader';
import { LinkProps } from '../Link';
import { IconProps } from '../Icon';
import Marquee from '../Marquee';
import ErrorBoundary from '../ErrorBoundary';
import styles from './DynamicMosaic.module.css';

export type DynamicMosaicProps = {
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
	 * Hides the description from media gallery and default variants.
	 */
	hideDescription?: boolean;
	/**
	 * Remove the default max width and inline padding
	 */
	fullwidth?: boolean;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

/**
 * Dynamic Mosaic displays data as a covers in set layouts of 3 or 4 slides.
 */

const DynamicMosaic = forwardRef<HTMLDivElement, DynamicMosaicProps>(
	function DynamicMosaic(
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
			hideDescription,
			fullwidth,
			className = '',
			...otherProps
		},
		ref,
	) {
		const sanitizedArr = data.slice(0, 4);
		const classes = getClasses({
			classes: [
				'dynamic-mosaic',
				sanitizedArr.length === 3
					? 'three-slides'
					: 'four-slides',
				fullwidth ? 'full-width' : 'contained-width',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		if (data.length > 4) {
			if (
				typeof process !== 'undefined' &&
				process.env?.NODE_ENV !== 'production'
			) {
				// eslint-disable-next-line no-console
				console.warn(
					`Dynamic Mosaic: Received too many slides in data. Only the first four will render.`,
				);
			}
		}
		if (data.length < 3) {
			if (
				typeof process !== 'undefined' &&
				process.env?.NODE_ENV !== 'production'
			) {
				// eslint-disable-next-line no-console
				console.warn(
					`Dynamic Mosaic: Requires three slides to render but ${data.length} provided. Component will not render.`,
				);
			}
			return <div />;
		}
		return (
			<ErrorBoundary name='Dynamic Mosaic'>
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
					<Marquee
						variant={
							sanitizedArr.length === 3
								? 'mosaic1'
								: 'mosaic2'
						}
					>
						{sanitizedArr.map((datum) => (
							<div
								key={datum.recid}
								className={styles['cover-container']}
							>
								<Cover
									className={styles['slide-primary']}
									heading={slideHeading}
									listingsCategoryMap={
										listingsCategoryMap
									}
									data={
										hideDescription
											? {
													...datum,
													description:
														undefined,
											  }
											: datum
									}
								/>
							</div>
						))}
					</Marquee>
				</div>
			</ErrorBoundary>
		);
	},
);

export default DynamicMosaic;
