import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent, HeadingType } from '../../types/shared';
import { CollectionsType } from '../../types/collections/CollectionsType';
import { getClasses } from '../../lib/componentLib';
import Banner, { BannerProps } from '../Banner';
import CollectionHeader from '../CollectionHeader/CollectionHeader';
import { LinkProps } from '../Link';
import { IconProps } from '../Icon';
import styles from './AlternatingBanner.module.css';

export type AlternatingBannerProps = {
	/**
	 * Sets the slide data.
	 */
	data: {
		data: CollectionsType;
		buttonText?: string;
		heading?: HeadingType;
	}[];
	/**
	 * An override for the default size of the images.
	 */
	defaultSize?: BannerProps['defaultSize'];
	/**
	 * An override for the breakpoint sizes of the images.
	 */
	sizes?: BannerProps['sizes'];
	/**
	 * The title for the heading area. Without one the header will not display.
	 */
	title?: string;
	/**
	 * The view all button name for the heading area
	 */
	buttonName?: string;
	/**
	 * The link props for the view all button
	 */
	link?: LinkProps;
	/**
	 * The end icon for the view all button
	 */
	linkEndIcon?: IconProps;
	/**
	 * Determines the heading tag of the banners title.
	 */
	heading?: HeadingType;
	/**
	 * Remove the default max width and inline padding.
	 */
	fullwidth?: boolean;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLElement>;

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

const AlternatingBanner = forwardRef<
	HTMLDivElement,
	AlternatingBannerProps
>(function AlternatingBanner(
	{
		data,
		defaultSize,
		sizes,
		title,
		buttonName: buttonLabel = 'View All',
		link,
		linkEndIcon,
		heading = 3,
		fullwidth,
		className = '',
		...args
	},
	ref,
) {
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
					heading={heading}
					link={link}
					linkEndIcon={linkEndIcon}
					buttonName={buttonLabel}
				/>
				{!!data && (
					<div className={styles.content}>
						{data.map((item) => (
							<Banner
								key={item.data.title}
								data={item.data}
								defaultSize={defaultSize}
								sizes={sizes}
								heading={item.heading}
								fullwidth
								buttonText={item.buttonText}
							/>
						))}
					</div>
				)}
			</div>
		</ErrorBoundary>
	);
});

export default AlternatingBanner;
