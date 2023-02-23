import React, { forwardRef } from 'react';
import { getClasses } from '../../lib/componentLib';
import { SVComponent } from '../../types/shared';
import { Text } from '../Text';
import { WrapLink } from '../Link';
import SVImage, { ImageType } from '../Image';
import Tag from '../Tag';
import StarScale, { StarRatingType } from '../StarScale';
import PriceScale, { PriceRatingType } from '../PriceScale';
import styles from './Card.module.css';

/**
 * Each CategoryMap property is a macro-category, and takes an array of category IDs that can be grouped into that macro-category.
 */
export type CategoryMap = {
	accommodation: number[];
	restaurant: number[];
	attraction: number[];
	tour: number[];
};

export type CardProps = {
	/**
	 * The object representing the data to display. Could be from a slide or a feed.
	 */
	data: {
		[index: string]: any;
		title: string;
		asset: ImageType;
		description?: string;
		category?: {
			id: number;
			name: string;
		};
		region?: string;
		recid?: string | number;
		rating?: StarRatingType;
		priceLevel?: PriceRatingType;
	};
	/**
	 * An object with category IDs grouped into macro-categories.
	 */
	listingsCategoryMap: CategoryMap;
	/**
	 * Determines the heading tag in the card's content section.
	 */
	heading: 1 | 2 | 3 | 4 | 5 | 6;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLElement>;

const Card = forwardRef<HTMLElement, CardProps>(function Card(
	{
		data,
		listingsCategoryMap,
		heading = 2,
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
	const classesArr: string[] = [
		'card',
		'slide',
		...className.trim().split(' '),
	];
	let catKey: keyof CategoryMap;

	if (data.category) {
		// eslint-disable-next-line no-restricted-syntax
		for (catKey in listingsCategoryMap) {
			if (
				listingsCategoryMap[catKey].some(
					(cat) => cat === data.category?.id,
				)
			) {
				isOfType[catKey] = true;
				classesArr.push(catKey);
			}
		}
	}

	// Object.keys(listingsCategoryMap).forEach((k: keyof CategoryMap) => {
	// 	if (listingsCategoryMap[k].some(cat => cat == data.category)) {
	// 		isOfType[k] = true;
	// 		classesArr.push(k);
	// 	}
	// });

	const classes = getClasses({
		classes: classesArr,
		cssModules: [styles],
	});

	return (
		<article
			className={classes}
			ref={ref}
			data-recid={data.recid}
			{...otherProps}
		>
			<div className={styles['content-section']}>
				{/* accommodation region */}
				{isOfType.accommodation && !!data.region && (
					<Tag
						className={styles['card-tag']}
						title={data.region}
					/>
				)}

				{/* restaurant category */}
				{isOfType.restaurant && !!data.category && (
					<Text
						className={styles['card-cat']}
						as='span'
					>
						{data.category.name}
					</Text>
				)}

				{/* title */}
				<Text
					className={styles['card-title']}
					as={`h${heading}`}
					variant={`heading${heading}`}
				>
					<WrapLink link={data.link}>{data.title}</WrapLink>
				</Text>

				{/* accommodation category */}
				{isOfType.accommodation && !!data.category && (
					<Text
						className={styles['card-cat']}
						as='span'
					>
						{data.category.name}
					</Text>
				)}

				{/* restaurant region */}
				{isOfType.restaurant && !!data.region && (
					<Tag
						className={styles['card-tag']}
						title={data.region}
					/>
				)}

				{/* star rating */}
				{(isOfType.accommodation || isOfType.restaurant || isOfType.tour || isOfType.attraction) && !!data.rating && (
					<StarScale className={styles['card-stars']} level={data.rating} />
				)}

				{/* restaurant price level */}
				{isOfType.restaurant && !!data.priceLevel && (
					<PriceScale className={styles['card-price']} level={data.priceLevel} />
				)}

				{/* description (doesn't appear on any of the macro-categories) */}
				{Object.values(isOfType).every((val) => !val) &&
					!!data.description && (
					<Text className={styles['card-desc']}>
						{data.description}
					</Text>
				)}
			</div>

			{/* slide asset */}
			<div className={styles['card-img-cont']}>
				<SVImage
					sources={data.asset.sources}
					defaultSource={data.asset.defaultSource}
					altText={data.asset.altText}
					loading={data.asset.loading}
				/>
			</div>
		</article>
	);
});

export default Card;