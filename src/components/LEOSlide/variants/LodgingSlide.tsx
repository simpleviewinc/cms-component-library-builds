import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import LEOSlideLayout, {
	LEOSlideMapLayoutProps,
} from '../layout/LEOSlideLayout';
import LEOSlideMapButton from './LEOSlideMapButton';
import AmenityLabel from '../../AmenityLabel';
import { Text } from '../../Text';
import Rating from '../../Rating';
import slideStyles from '../LEOSlide.module.css';
import styles from './LodgingSlide.module.css';

const LodgingSlide = forwardRef<HTMLDivElement, LEOSlideMapLayoutProps>(
	function LodgingSlide(
		{
			data,
			heading,
			imageAspectRatio,
			pageLayoutType,
			onMapButtonClickHandler,
			className = '',
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: [
				'leo-slide-lodging',
				'lodging',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});
		return (
			<LEOSlideLayout
				ref={ref}
				data={data}
				imageAspectRatio={imageAspectRatio}
				heading={heading}
				{...otherProps}
				className={classes}
			>
				{data.region && (
					<Text
						className={slideStyles['meta-text']}
						as='p'
						variant='textSm'
						weight='medium'
					>
						{data.region.title}
					</Text>
				)}
				{data.subcats && (
					<Text
						className={slideStyles['meta-text']}
						as='p'
						variant='textSm'
						weight='medium'
					>
						{data.subcats[0].title}
					</Text>
				)}

				{data.rating && (
					<Rating
						className={slideStyles.rating}
						rating={data.rating.rating}
						ratingLink={data.rating.link}
					/>
				)}
				{pageLayoutType === 'map' &&
					onMapButtonClickHandler && (
						<LEOSlideMapButton
							slideId={data._id}
							onMapButtonClickHandler={
								onMapButtonClickHandler
							}
						/>
					)}
				{data.amenities && (
					<div className={styles.amenities}>
						{data.amenities.slice(0, 3).map(
							(amenity) =>
								amenity.label && (
									<AmenityLabel
										aria-hidden='false'
										key={amenity.fieldid}
										title={amenity.label}
										icon={amenity.icon}
									/>
								),
						)}
					</div>
				)}
			</LEOSlideLayout>
		);
	},
);

export default LodgingSlide;
