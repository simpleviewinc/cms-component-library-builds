import React from 'react';
import { faChevronRight } from '@fortawesome/pro-solid-svg-icons';
import { SVComponentWithRef, HeadingType } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Cover, { CoverProps } from '../Cover';
import CollectionHeader from '../CollectionHeader/CollectionHeader';
import Postcard, { PostcardProps } from '../Postcard';
import { LinkProps } from '../Link';
import { IconProps } from '../Icon';
import ErrorBoundary from '../ErrorBoundary';
import styles from './DynamicMarquee.module.css';

export type DynamicMarqueeProps = {
	/**
	 * The feature slide data that dsiplays as a Cover.
	 */
	featureSlide: CoverProps;
	/**
	 * The array of objects representing the non-feature slide data to display as Postcards.
	 */
	slides: PostcardProps[];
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
} & SVComponentWithRef;

/**
 * Dynamic Marquee displays data as a cover and three postcards.
 */

const DynamicMarquee = ({
	featureSlide,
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
	fullwidth,
	className = '',
	ref,
	...otherProps
}: DynamicMarqueeProps) => {
	const classes = getClasses({
		classes: [
			'dynamic-marquee',
			fullwidth ? 'full-width' : 'contained-width',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	const sanitizedArr = slides.slice(0, 3);

	if (!featureSlide) {
		if (
			typeof process !== 'undefined' &&
			process.env?.NODE_ENV !== 'production'
		) {
			// eslint-disable-next-line no-console
			console.warn(
				`Dynamic Marquee: A featureSlide must be provided to render.`,
			);
		}
	}
	if (slides.length > 3) {
		if (
			typeof process !== 'undefined' &&
			process.env?.NODE_ENV !== 'production'
		) {
			// eslint-disable-next-line no-console
			console.warn(
				`Dynamic Marquee: Received too many slides in data. Only the first three will render.`,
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
				`Dynamic Marquee: Requires three slides to render but ${slides.length} provided. Component will not render.`,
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
					{featureSlide && (
						<Cover
							className={styles['slide-primary']}
							key={featureSlide.id}
							heading={slideHeading}
							{...featureSlide}
						/>
					)}
					<div className={styles['slide-secondary-wrapper']}>
						{sanitizedArr.map((slide) => (
							<Postcard
								className={styles['slide-secondary']}
								key={slide.id}
								{...slide}
								sponsored={false} // this is not styled to support sponsored. Supressing for now. DTN specific components are planned.
								heading={slideHeading}
							/>
						))}
					</div>
				</div>
			</div>
		</ErrorBoundary>
	);
};

export default DynamicMarquee;
