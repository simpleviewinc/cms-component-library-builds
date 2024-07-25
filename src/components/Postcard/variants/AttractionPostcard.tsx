import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { SVComponent, HeadingType } from '../../../types/shared';
import { DataType } from '../../../types/data-types';
import { Text } from '../../Text';
import SlideMedia from '../../SlideMedia';
import { WrapLink } from '../../Link';
import TagList from '../../TagList';
import Image from '../../Image';
import PriceScale from '../../PriceScale';
import styles from '../Postcard.module.css';

export type AttractionPostcardProps = {
	data: DataType;
	heading?: HeadingType;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const AttractionPostcard = forwardRef<
	HTMLElement,
	AttractionPostcardProps
>(function AttractionPostcard(
	{ data, heading = 2, className = '', ...otherProps },
	ref,
) {
	const classes = getClasses({
		classes: [
			'postcard-attraction',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});
	const hasDetailList =
		!!data.region || !!data.subcats?.length || !!data.rating;

	return (
		<article
			className={classes}
			ref={ref}
			{...otherProps}
		>
			{!!data.isDTN && (
				<Text
					as='span'
					variant='slideSponsored'
					className={`${styles['minor-text']} ${styles.sponsored}`}
				>
					Sponsored
				</Text>
			)}

			<div className={styles['postcard-inner']}>
				<div className={styles.details}>
					<Text
						className={styles['postcard-title']}
						as={`h${heading}`}
						variant='slideTitle'
					>
						<WrapLink link={data.link}>
							{data.title}
						</WrapLink>
					</Text>
					{hasDetailList && (
						<>
							{!!data.region && (
								<Text variant='slideMeta'>
									{data.region.title}
								</Text>
							)}
							{!!data.subcats?.length && (
								<TagList
									tags={data.subcats.map((cat) => ({
										title: cat.title,
									}))}
								/>
							)}
							{!!data.rating && (
								<WrapLink
									className={styles.rating}
									link={{
										url: data.rating.link,
										target: '_blank',
									}}
								>
									<Image
										id='rating-star'
										defaultSource={{
											imageUrl: data.rating.image,
										}}
										alt={`${data.rating.rating} star rating`}
									/>
								</WrapLink>
							)}
							{!!data.price && (
								<PriceScale level={data.price.value} />
							)}
						</>
					)}
				</div>

				<SlideMedia
					asset={{
						id: data.asset._id,
						defaultSource: {
							imageUrl: data.asset.thumbnail,
						},
						altText: data.asset.altText || data.title,
					}}
					type={data.asset.type}
					link={data.link}
					hasTripBuilder={data.hasTripBuilder}
					favoritesData={
						data.recid
							? {
									type: data.type,
									id: data.recid,
							  }
							: undefined
					}
				/>
			</div>
		</article>
	);
});

export default AttractionPostcard;
