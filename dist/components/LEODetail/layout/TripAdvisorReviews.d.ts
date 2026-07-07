import React from 'react';
import { SVComponentWithRef, SVSharedCollectionTypeBase } from '../../../types/shared';
export type TripAdvisorReviewsProps = Exclude<SVSharedCollectionTypeBase['tripAdvisor'], undefined> & SVComponentWithRef;
declare const TripAdvisorReviews: ({ rating, rankText, reviewCount, reviewLink, ratingImage, className, ref, ...otherProps }: TripAdvisorReviewsProps) => React.JSX.Element;
export default TripAdvisorReviews;
