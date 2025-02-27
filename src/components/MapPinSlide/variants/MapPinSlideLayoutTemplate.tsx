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
import type { ListingType } from '../../../types/LEO/ListingType';
import type { ListingDetailType } from '../../../types/LEO/detail/ListingDetailType';
import styles from '../MapPinSlide.module.css';

export type MapPinSlideLayoutTemplateProps = {
	data: ListingType | ListingDetailType;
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
		const hasTripAdvisor =
			(data as ListingType).tripadvisor?.rating ||
			(data as ListingDetailType).tripAdvisor;
		const taRating =
			(data as ListingType).tripadvisor?.rating ||
			(data as ListingDetailType).tripAdvisor?.rating;
		const taRatingLink =
			(data as ListingType).tripadvisor?.taurl ||
			(data as ListingDetailType).tripAdvisor?.reviewLink;
		const taRatingImageUrl =
			(data as ListingType).tripadvisor?.ratingimage ||
			(data as ListingDetailType).tripAdvisor?.ratingImage;

		if (
			hasTripAdvisor &&
			taRating &&
			taRatingLink &&
			taRatingImageUrl
		)
			return {
				rating: taRating,
				ratingLink: taRatingLink,
				tripAdvisorRatingImageUrl: taRatingImageUrl,
			};
		return null;
	})();

	const linkUrl =
		(data as ListingType).url || (data as ListingDetailType).weburl;

	const mediaId =
		(data as ListingType).media?.[0].mediaid ||
		(data as ListingDetailType).media?.[0].id;
	const mediaUrl =
		(data as ListingType).media?.[0].mediathumburl ||
		(data as ListingType).media?.[0].mediaurl ||
		(data as ListingType).primary_image_url ||
		(data as ListingDetailType).media?.[0].defaultSource.imageUrl;
	const mediaAltText =
		(data as ListingType).media?.[0]?.medianame ||
		(data as ListingDetailType).media?.[0].altText ||
		`${data.title}`;

	return (
		<div
			className={classes}
			ref={ref}
			aria-labelledby={`${data.recid}_title`}
			{...otherProps}
		>
			<div className={styles.details}>
				<WrapLink
					link={linkUrl ? { url: linkUrl } : undefined}
					className={styles['wrap-link']}
				>
					<Text
						className={styles['map-pin-slide-title']}
						id={`${data.recid}_title`}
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
				!!(mediaId && mediaUrl && mediaAltText) && (
					<SlideMedia
						asset={{
							id: String(mediaId),
							defaultSource: {
								imageUrl: mediaUrl as string,
							},
							altText: mediaAltText,
						}}
						type='image'
						aspectRatio={[1, 1]}
					/>
				)}
		</div>
	);
});

export default MapPinSlideLayoutTemplate;
