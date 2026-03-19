import React from 'react';
import { faChevronRight } from '@fortawesome/pro-regular-svg-icons';
import ErrorBoundary from '../../ErrorBoundary';
import {
	SVComponentWithRef,
	SVSharedCollectionTypeBase,
} from '../../../types/shared';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import Rating from '../../Rating';
import { WrapLink } from '../../Link';
import Icon from '../../Icon';
import styles from '../LEODetail.module.css';

export type TripAdvisorReviewsProps = Exclude<
	SVSharedCollectionTypeBase['tripAdvisor'],
	undefined
> &
	SVComponentWithRef;

const TripAdvisorReviews = ({
	rating,
	rankText,
	reviewCount,
	reviewLink,
	ratingImage,
	className = '',
	ref,
	...otherProps
}: TripAdvisorReviewsProps) => {
	const classes = getClasses({
		classes: [
			'tripadvisor-reviews',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	return (
		<ErrorBoundary name='TripAdvisor Reviews'>
			{rating && (
				<div
					ref={ref}
					className={classes}
					{...otherProps}
				>
					<div className={styles.tripadvisor}>
						<Rating
							rating={rating}
							tripAdvisorRatingImageUrl={ratingImage}
							ratingLink={reviewLink}
						/>
						{rankText && (
							<Text
								variant='textSm'
								weight='medium'
							>
								{rankText}
							</Text>
						)}
						{reviewLink && reviewCount !== undefined && (
							<WrapLink
								className={styles['reviews-link']}
								link={{
									url: reviewLink,
								}}
							>
								<Text
									as='div'
									variant='textSm'
									weight='medium'
								>
									{reviewCount} Reviews
									<Icon
										def={faChevronRight}
										iconSize='sm'
									/>
								</Text>
							</WrapLink>
						)}
					</div>
				</div>
			)}
		</ErrorBoundary>
	);
};

export default TripAdvisorReviews;
