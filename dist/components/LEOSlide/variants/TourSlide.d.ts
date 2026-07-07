import React from 'react';
import { LEOSlideLayoutProps } from '../layout/LEOSlideLayout';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
type TourSlideProps = LEOSlideLayoutProps & Pick<SVSharedCollectionTypeBase, 'region' | 'category' | 'duration'>;
declare const TourSlide: ({ region, category, duration, className, ...otherProps }: TourSlideProps) => React.JSX.Element;
export default TourSlide;
