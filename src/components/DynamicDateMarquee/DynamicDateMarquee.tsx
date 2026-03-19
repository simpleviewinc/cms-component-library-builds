import React from 'react';
import { faChevronRight } from '@fortawesome/pro-solid-svg-icons';
import { SVComponentWithRef, HeadingType } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Cover, { CoverProps } from '../Cover';
import DateTidbit, { DateTidbitProps } from '../DateTidbit';
import CollectionHeader from '../CollectionHeader/CollectionHeader';
import { LinkProps } from '../Link';
import { IconProps } from '../Icon';
import ErrorBoundary from '../ErrorBoundary';
import styles from './DynamicDateMarquee.module.css';

export type DynamicDateMarqueeProps = {
	/**
	 * The feature slide data that dsiplays as a Cover.
	 */
	featureSlide: CoverProps;
	/**
	 * The array of objects representing the non-feature slide data to display as Date Tidbits.
	 */
	slides: DateTidbitProps[];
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
 * DynamicDateMarquee displays event data as a cover and up to four tidits.
 */

const DynamicDateMarquee = ({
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
}: DynamicDateMarqueeProps) => {
	const classes = getClasses({
		classes: [
			'dynamic-date-marquee',
			fullwidth ? 'full-width' : 'contained-width',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	const sanitizedArr = slides.slice(0, 4);

	if (!featureSlide) {
		if (
			typeof process !== 'undefined' &&
			process.env?.NODE_ENV !== 'production'
		) {
			// eslint-disable-next-line no-console
			console.warn(
				`Dynamic Dat Marquee: A featureSlide must be provided to render.`,
			);
		}
	}
	if (slides.length > 4) {
		if (
			typeof process !== 'undefined' &&
			process.env?.NODE_ENV !== 'production'
		) {
			// eslint-disable-next-line no-console
			console.warn(
				`Dynamic Date Marquee: Received too many slides in data. Only the first four will render.`,
			);
		}
	}
	if (slides.length < 4) {
		if (
			typeof process !== 'undefined' &&
			process.env?.NODE_ENV !== 'production'
		) {
			// eslint-disable-next-line no-console
			console.warn(
				`Dynamic Date Marquee: Requires four events to render - ${slides.length} provided. Component will not render.`,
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
					<Cover
						className={styles['slide-primary']}
						key={featureSlide.id}
						heading={slideHeading}
						{...featureSlide}
					/>
					<div className={styles['slide-secondary-wrapper']}>
						{sanitizedArr.map((slide) => (
							<DateTidbit
								className={styles['slide-secondary']}
								key={slide.id}
								heading={slideHeading}
								{...slide}
							/>
						))}
					</div>
				</div>
			</div>
		</ErrorBoundary>
	);
};

export default DynamicDateMarquee;
