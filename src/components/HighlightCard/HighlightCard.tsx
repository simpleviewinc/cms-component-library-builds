import React, { forwardRef, useId } from 'react';
import { faChevronRight } from '@fortawesome/pro-solid-svg-icons';
import ErrorBoundary from '../ErrorBoundary';
import { HeadingType, SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './HighlightCard.module.css';
import { LinkProps } from '../Link';
import { IconProps } from '../Icon';
import HighlightCardSlide from './HighlightCardSlide/HighlightCardSlide';
import CollectionHeader from '../CollectionHeader/CollectionHeader';
import { CollectionsType } from '../../types/collections/CollectionsType';

function mapSlideData(item: CollectionsType): {
	title: string;
	altText: string;
	description: string;
	displayDate: string | undefined;
	assetSource: string;
	assetFormat: 'jpg' | 'avif' | 'webp' | 'png' | 'gif';
	assetAltText: string;
	url?: string;
	slideId: string;
} {
	let displayDate: string | undefined;
	if ('nextDate' in item && item.nextDate) {
		displayDate = item.nextDate;
	} else if ('startDate' in item && item.startDate) {
		displayDate = item.startDate;
	} else if ('endDate' in item && item.endDate) {
		displayDate = item.endDate;
	}

	let assetSource = '';
	let assetFormat: 'jpg' | 'avif' | 'webp' | 'png' | 'gif' = 'jpg';
	let altText = '';
	let description = '';

	if (item && 'asset' in item) {
		if (
			item.asset &&
			'alt_text' in item.asset &&
			item.asset.alt_text
		) {
			altText = item.asset.alt_text;
		} else if (
			item.asset &&
			'title' in item.asset &&
			item.asset.title
		) {
			altText = item.asset.title;
		}
		if (
			item.asset &&
			'resource_raw' in item.asset &&
			item.asset.resource_raw?.url
		) {
			assetSource = item.asset?.resource_raw.url;
		} else if (
			item.asset &&
			'resource' in item.asset &&
			item.asset.resource?.raw?.public_id
		) {
			assetSource = item.asset?.resource.raw.public_id;
			assetFormat = item.asset.resource.raw.format ?? 'jpg';
		}
	} else {
		assetSource = '';
	}

	if ('description' in item && item.description) {
		description = item.description;
	}

	let slideId = '';
	// @ts-expect-error Not all collection types have _id
	if (item._id) {
		// @ts-expect-error Not all collection types have _id
		slideId = item._id;
		// @ts-expect-error Not all collection types have recid
	} else if (item.recid) {
		// @ts-expect-error Not all collection types have recid
		slideId = item.recid;
	} else {
		slideId = `${item.title}-${item.link?.url || description}`;
	}

	return {
		title: item.title || '',
		altText,
		description,
		displayDate,
		assetSource,
		assetFormat,
		assetAltText: altText,
		url: item.link?.url,
		slideId,
	};
}

export type HighlightCardProps = {
	/**
	 * The data array to render
	 */
	dataArray?: {
		data: CollectionsType;
		buttonText?: string;
		heading?: HeadingType;
	}[];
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
	 * The heading tag level for the slide title
	 */
	slideHeading?: HeadingType;
	/**
	 * Remove the default max width and inline padding
	 */
	fullwidth?: boolean;
	/**
	 * The text of the read more button if not provided at the slide level
	 */
	defaultButtonText?: string;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * The HighlightCard component displays between 2 and 4 highlight cards in a row.
 *
 * If the `dataArray` prop is empty or contains less than 2 slides, the component will not render anything.
 *
 * If the `dataArray` prop contains more than 4 slides, the component will only display the first 4 slides.
 */
const HighlightCard = forwardRef<HTMLDivElement, HighlightCardProps>(
	function HighlightCard(
		{
			dataArray: dataArrayArg = [],
			headingTitle,
			heading = 2,
			slideHeading = 3,
			headingLink,
			headingLinkEndIcon = {
				def: faChevronRight,
				iconSize: 'sm',
			},
			headingButtonText = 'View All',
			className = '',
			fullwidth = false,
			defaultButtonText = 'Read More',
			...otherProps
		},
		ref,
	) {
		const id = `highlight-card-${useId()}`;

		if (dataArrayArg.length < 2) {
			if (
				typeof process !== 'undefined' &&
				process.env?.NODE_ENV !== 'production'
			) {
				// eslint-disable-next-line no-console
				console.error(
					`HighlightCard: dataArray must contain at least 2 slides, got ${dataArrayArg.length}, component will not render.`,
				);
			}

			return null;
		}

		if (dataArrayArg.length > 4) {
			if (
				typeof process !== 'undefined' &&
				process.env?.NODE_ENV !== 'production'
			) {
				// eslint-disable-next-line no-console
				console.warn(
					`HighlightCard: dataArray must contain at most 4 slides, got ${dataArrayArg.length}, component will only display the first 4 slides.`,
				);
			}
		}

		const dataArray = dataArrayArg.slice(0, 4);

		const classes = getClasses({
			classes: [
				'highlight-card',
				`slide-count-${dataArray.length}`,
				fullwidth ? 'full-width' : 'contained-width',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		return (
			<ErrorBoundary name='HighlightCard'>
				<div
					ref={ref}
					className={classes}
					{...otherProps}
				>
					<CollectionHeader
						title={headingTitle}
						heading={heading}
						link={headingLink}
						linkEndIcon={headingLinkEndIcon}
						buttonName={headingButtonText}
					/>
					<div
						className={`container-wrapper ${styles['container-wrapper']}`}
					>
						{dataArray.map((slide) => {
							const {
								title,
								description,
								displayDate,
								assetSource,
								assetAltText,
								assetFormat,
								url,
								slideId,
							} = mapSlideData(slide.data);

							return (
								<div
									key={`${id}-${slideId}`}
									id={`${id}-${slideId}`}
									className={`container-root ${styles['container-root']}`}
								>
									<HighlightCardSlide
										title={title}
										description={description}
										date={displayDate}
										assetSource={assetSource}
										assetFormat={assetFormat}
										assetAltText={assetAltText}
										url={url}
										buttonText={
											slide.buttonText ||
											defaultButtonText
										}
										heading={
											slide.heading ||
											slideHeading
										}
									/>
								</div>
							);
						})}
					</div>
				</div>
			</ErrorBoundary>
		);
	},
);

export default HighlightCard;
