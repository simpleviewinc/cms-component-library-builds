import React from 'react';
import { faChevronRight } from '@fortawesome/pro-solid-svg-icons';
import { SVComponentWithRef, HeadingType } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Cover, { CoverProps } from '../Cover';
import CollectionHeader from '../CollectionHeader/CollectionHeader';
import { LinkProps } from '../Link';
import { IconProps } from '../Icon';
import Marquee from '../Marquee';
import ErrorBoundary from '../ErrorBoundary';
import styles from './DynamicMosaic.module.css';

export type DynamicMosaicProps = {
	/**
	 * The array of objects representing the slides to display.
	 */
	slides: CoverProps[];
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
} & SVComponentWithRef;

/**
 * Dynamic Mosaic displays data as a covers in set layouts of 3 or 4 slides.
 */

const DynamicMosaic = ({
	slides,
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
	ref,
	...otherProps
}: DynamicMosaicProps) => {
	const sanitizedArr = slides.slice(0, 4);
	const classes = getClasses({
		classes: [
			'dynamic-mosaic',
			sanitizedArr.length === 3 ? 'three-slides' : 'four-slides',
			fullwidth ? 'full-width' : 'contained-width',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	if (slides.length > 4) {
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
	if (slides.length < 3) {
		if (
			typeof process !== 'undefined' &&
			process.env?.NODE_ENV !== 'production'
		) {
			// eslint-disable-next-line no-console
			console.warn(
				`Dynamic Mosaic: Requires three slides to render but ${slides.length} provided. Component will not render.`,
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
					{sanitizedArr.map((slide) => {
						const { description, ...slideProps } =
							slide as typeof slide & {
								description?: string;
							};
						return (
							<div
								key={slide.id}
								className={styles['cover-container']}
							>
								<Cover
									className={styles['slide-primary']}
									heading={slideHeading}
									{...slideProps}
									{...(!hideDescription &&
										description && {
											description,
										})}
								/>
							</div>
						);
					})}
				</Marquee>
			</div>
		</ErrorBoundary>
	);
};
export default DynamicMosaic;
