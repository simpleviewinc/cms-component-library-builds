import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import {
	SVComponentWithChildren,
	HeadingType,
} from '../../../types/shared';
import { Text } from '../../Text';
import { DataType } from '../../../types/data-types';
import SlideMedia from '../../SlideMedia';
import Rating from '../../Rating';
import { WrapLink } from '../../Link';
import styles from '../MapPinSlide.module.css';

export type MapPinSlideLayoutTemplateProps = {
	data: DataType;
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
		showRating,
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

	return (
		<div
			className={classes}
			ref={ref}
			aria-labelledby={`${data._id}_title`}
			{...otherProps}
		>
			<div className={styles.details}>
				<WrapLink
					link={data.link}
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
				{showRating && data.rating && (
					<Rating
						className={styles.rating}
						rating={data.rating.rating}
						ratingLink={data.rating.link}
					/>
				)}
			</div>
			<SlideMedia
				asset={{
					id: data.asset._id,
					defaultSource: {
						imageUrl: data.asset.thumbnail,
					},
					altText: data.asset.altText,
				}}
				type={data.asset.type}
				aria-label={data.title}
				aspectRatio={[1, 1]}
			/>
		</div>
	);
});

export default MapPinSlideLayoutTemplate;
