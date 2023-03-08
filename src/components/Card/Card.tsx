import React, { forwardRef } from 'react';
import { getClasses } from '../../lib/componentLib';
import { SVComponent, HeadingType } from '../../types/shared';
import {
	CardTypes,
	CategoryMap,
	DetailsType,
} from '../../types/details';
import Details from '../Details';
import SlideMedia, { AssetType } from '../SlideMedia';
import { Text } from '../Text';
import styles from './Card.module.css';

export type CardProps = {
	/**
	 * The object representing the data to display. Could be from a slide or a feed.
	 */
	data: {
		[index: string]: any;
		asset: AssetType;
		feedType: Exclude<CardTypes, keyof CategoryMap> | 'listings';
		recid?: string | number;
		sponsored?: boolean;
	} & Exclude<DetailsType, 'credits' | 'heading'>;
	/**
	 * An object with category IDs grouped into macro-categories.
	 */
	listingsCategoryMap: CategoryMap;
	/**
	 * Determines the heading tag in the card's content section.
	 */
	heading?: HeadingType;
	variant?: 'card' | 'postcard' | 'cover';
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const Card = forwardRef<HTMLElement, CardProps>(function Card(
	{
		data,
		listingsCategoryMap,
		heading = 2,
		variant = 'card',
		className = '',
		...otherProps
	},
	ref,
) {
	const isOfType: {
		[Property in keyof CategoryMap]: boolean;
	} = {
		accommodation: false,
		restaurant: false,
		attraction: false,
		tour: false,
	};
	const hasTripBuilder =
		!!data.hasTripBuilder &&
		(data.feedType === 'listings' ||
			data.feedType === 'events' ||
			data.feedType === 'offers');
	const classes = getClasses({
		classes: [variant, 'slide', ...className.trim().split(' ')],
		cssModules: [styles],
	});
	let cardType: CardTypes | null = null;
	let details: DetailsType | null = null;

	if (data.primaryCategory) {
		Object.keys(listingsCategoryMap).forEach((k) => {
			const key = k as keyof CategoryMap;

			if (
				listingsCategoryMap[key].some(
					(cat) => cat === data.primaryCategory?.id,
				)
			) {
				isOfType[key] = true;
				cardType = key;
			}
		});
	}

	if (!cardType && data.feedType && data.feedType !== 'listings') {
		cardType = data.feedType;
	}

	details = {
		...data,
		heading,
		credits: data.asset.credits,
	};

	if (variant !== 'card') {
		if (isOfType.accommodation) {
			details.region = undefined;
		}

		if (isOfType.restaurant) {
			details.primaryCategory = undefined;
		}
	}

	return (
		<article
			className={classes}
			ref={ref}
			data-recid={data.recid}
			{...otherProps}
		>
			{!!data.sponsored && (
				<Text
					as='span'
					className={`${styles['minor-text']} ${styles.sponsored}`}
				>
					Sponsored
				</Text>
			)}

			<div className={styles['card-inner']}>
				{!!cardType && (
					<div className={styles['content-section']}>
						<Details
							details={details}
							type={cardType}
						/>
					</div>
				)}

				{/* slide asset */}
				<SlideMedia
					asset={data.asset}
					link={data.link}
					hasTripBuilder={hasTripBuilder}
				/>
			</div>
		</article>
	);
});

export default Card;
