import React from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponentWithRef, HeadingType } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Banner, { type BannerSlideProps } from '../Banner';
import CollectionHeader from '../CollectionHeader/CollectionHeader';
import { LinkProps } from '../Link';
import { IconProps } from '../Icon';
import styles from './AlternatingBanner.module.css';

export type AlternatingBannerProps = {
	/**
	 * Sets the slide data.
	 */
	data: BannerSlideProps[];
	/**
	 * The title for the heading area. Without one the header will not display.
	 */
	headerTitle?: string;
	/**
	 * The view all button name for the heading area
	 */
	headerButtonText?: string;
	/**
	 * The link props for the view all button
	 */
	headerLink?: LinkProps;
	/**
	 * The end icon for the view all button
	 */
	headerLinkEndIcon?: IconProps;
	/**
	 * Determines the heading tag of the banners header title (not the slide title).
	 */
	headerHeading?: HeadingType;
	/**
	 * Remove the default max width and inline padding.
	 */
	fullwidth?: boolean;
} & SVComponentWithRef;

/**
 * The `AlternatingBanner` component displays a column of banners with the image and text alternating positions.
 *
 * The following are some classes and CSS variables can be utilized for easy conditional rendering / to override default styles:
 * - `--alt-banner-padding-inline-override` overrides the inline padding of the entire alternating banner when not set to `fullwidth`.
 * - `--alt-banner-max-width-override` overrides the max-width of the entire alternating banner when not set to `fullwidth`.
 * - `--alt-banner-gap-override` overrides the gap of the entire alternating banner.
 * - `--alt-banner-heading-gap-override` overrides the gap of the heading title and link portion of the alternating banner.
 * - `--alt-banner-content-gap-override` overrides the gap of the content portion of the alternating banner.
 */

const AlternatingBanner = ({
	data,
	title,
	headerButtonText = 'View All',
	headerLink,
	headerLinkEndIcon,
	headerHeading = 3,
	fullwidth,
	className = '',
	ref,
	...args
}: AlternatingBannerProps) => {
	const classes = getClasses({
		classes: [
			'alternating-banner',
			fullwidth ? 'full-width' : 'contained-width',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	return (
		<ErrorBoundary name='Alternating Banner'>
			<div
				ref={ref}
				className={classes}
				{...args}
			>
				<CollectionHeader
					className={styles['alternating-banner-heading']}
					title={title}
					heading={headerHeading}
					link={headerLink}
					linkEndIcon={headerLinkEndIcon}
					buttonName={headerButtonText}
				/>
				{!!data && (
					<div className={styles.content}>
						{data.map((item) => (
							<Banner
								key={item.title}
								{...item}
								fullwidth
							/>
						))}
					</div>
				)}
			</div>
		</ErrorBoundary>
	);
};

export default AlternatingBanner;
