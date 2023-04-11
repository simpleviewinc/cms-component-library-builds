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
import { PostcardVariants, aspectRatios } from '../Postcard.types';

export type AttractionPostcardProps = {
	data: DataType;
	heading?: HeadingType;
	variant: keyof typeof PostcardVariants;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const AttractionPostcard = forwardRef<
	HTMLElement,
	AttractionPostcardProps
>(function AttractionPostcard(
	{ data, heading = 2, className = '', variant, ...otherProps },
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
						defaultSource: {
							imageUrl: data.asset.thumbnail,
						},
					}}
					type={data.asset.type}
					link={data.link}
					hasTripBuilder={data.hasTripBuilder}
					aspectRatio={aspectRatios[variant]}
				/>
			</div>
		</article>
	);
});

export default AttractionPostcard;
