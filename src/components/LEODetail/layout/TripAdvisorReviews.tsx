import React, { forwardRef } from 'react';
import ErrorBoundary from '../../ErrorBoundary';
import { SVComponent } from '../../../types/shared';
import { getClasses } from '../../../lib/componentLib';
import type { ListingDetailType } from '../../../types/LEO/detail/ListingDetailType';
import { Text } from '../../Text';
import Rating from '../../Rating';
import { WrapLink } from '../../Link';
import Icon from '../../Icon';
import styles from '../LEODetail.module.css';

export type TripAdvisorReviewsProps = {
	/**
	 * Data used to populate Sidebar TripAdvisor review
	 */
	tripAdvisor: ListingDetailType['tripAdvisor'];
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

const TripAdvisorReviews = forwardRef<
	HTMLDivElement,
	TripAdvisorReviewsProps
>(function TripAdvisorReviews(
	{ tripAdvisor, className = '', ...otherProps },
	ref,
) {
	const classes = getClasses({
		classes: [
			'tripadvisor-reviews',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	return (
		<ErrorBoundary name='TripAdvisor Reviews'>
			<div
				ref={ref}
				className={classes}
				{...otherProps}
			>
				{tripAdvisor?.rating && (
					<div className={styles.tripadvisor}>
						{tripAdvisor?.rating && (
							<Rating
								rating={tripAdvisor?.rating}
								tripAdvisorRatingImageUrl={
									tripAdvisor.ratingImage
								}
								ratingLink={
									tripAdvisor.reviewLink
								}
							/>
						)}
						{tripAdvisor?.rankText && (
							<Text
								variant='textSm'
								weight='medium'
							>
								{tripAdvisor.rankText}
							</Text>
						)}
						{tripAdvisor?.reviewLink && (
							<WrapLink
								className={styles['reviews-link']}
								link={{
									url: tripAdvisor
										.reviewLink,
								}}
							>
								<Text
									as='div'
									variant='textSm'
									weight='medium'
								>
									{
										tripAdvisor
											.reviewCount
									}{' '}
									Reviews
									<Icon
										name='chevron-right'
										appearance='regular'
										iconSize='sm'
									/>
								</Text>
							</WrapLink>
						)}
					</div>
				)}
			</div>
		</ErrorBoundary>
	);
});

export default TripAdvisorReviews;
