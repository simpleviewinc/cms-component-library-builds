import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import {
	SVComponentWithChildren,
	HeadingType,
} from '../../../types/shared';
import SlideMedia from '../../SlideMedia';
import { Text } from '../../Text';
import Rating from '../../Rating';
import { WrapLink } from '../../Link';
import { ListingType } from '../../../types/LEO/ListingType';
import styles from '../MapPinSlide.module.css';

export type MapPinSlideLayoutTemplateProps = {
	data: ListingType;
	heading?: HeadingType;
	showRating?: boolean;
} & SVComponentWithChildren &
	React.HTMLAttributes<HTMLElement>;

const MapPinSlideLayoutTemplate = forwardRef<
	HTMLDivElement,
	MapPinSlideLayoutTemplateProps
>(function MapPinSlideLayoutTemplate(
	{
		data,
		heading = 2,
		showRating = true,
		className = '',
		children,
		...otherProps
	},
	ref,
) {
	const classes = getClasses({
		classes: [
			'map-pin-slide-template',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});
	const rating = (() => {
		if (data.tripadvisor?.rating)
			return {
				rating: data.tripadvisor.rating,
				ratingLink: data.tripadvisor.taurl,
				tripAdvisorRatingImageUrl: data.tripadvisor.ratingimage,
			};
		if (data.yelp?.rating)
			return {
				rating: data.yelp.rating,
				ratingLink: data.yelp.url,
			};
		return null;
	})();

	return (
		<div
			className={classes}
			ref={ref}
			aria-labelledby={`${data._id}_title`}
			{...otherProps}
		>
			<div className={styles.details}>
				<WrapLink
					link={data.url ? { url: data.url } : undefined}
					className={styles['wrap-link']}
				>
					<Text
						className={styles['map-pin-slide-title']}
						id={`${data._id}_title`}
						as={`h${heading}`}
						variant='textSm'
						weight='semibold'
					>
						{data.title}
					</Text>
				</WrapLink>
				{children}
				{showRating && !!rating && (
					<Rating
						className={styles.rating}
						{...rating}
					/>
				)}
			</div>

			{!!data.media?.length &&
				!!(
					data.media[0]?.mediathumburl ||
					data.media[0]?.mediaurl ||
					data.primary_image_url
				) && (
					<SlideMedia
						asset={{
							id: String(data.media[0].mediaid),
							defaultSource: {
								imageUrl: (data.media[0]
									?.mediathumburl ||
									data.media[0]?.mediaurl ||
									data.primary_image_url) as string,
							},
							altText:
								data.media[0]?.medianame ||
								`${data.title}`,
						}}
						type='image'
						aspectRatio={[1, 1]}
					/>
				)}
		</div>
	);
});

export default MapPinSlideLayoutTemplate;
