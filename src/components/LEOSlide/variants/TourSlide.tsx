import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import LEOSlideLayout, {
	LEOSlideMapLayoutProps,
} from '../layout/LEOSlideLayout';
import styles from '../LEOSlide.module.css';
import { Text } from '../../Text';
import Rating from '../../Rating';
import LEOSlideMapButton from './LEOSlideMapButton';

const TourSlide = forwardRef<HTMLDivElement, LEOSlideMapLayoutProps>(
	function TourSlide(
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
				'leo-slide-tour',
				'tour',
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
				{!!data.region?.title && (
					<Text
						className={styles['meta-text']}
						as='p'
						variant='textSm'
						weight='medium'
					>
						{data.region?.title}
					</Text>
				)}
				{!!data.rating?.rating && (
					<Rating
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
			</LEOSlideLayout>
		);
	},
);

export default TourSlide;
