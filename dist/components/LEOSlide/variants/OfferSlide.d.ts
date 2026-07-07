import React from 'react';
import { LEOSlideLayoutProps } from '../layout/LEOSlideLayout';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
type OfferSlideProps = LEOSlideLayoutProps & Pick<SVSharedCollectionTypeBase, 'listing' | 'startDate' | 'endDate'>;
declare const OfferSlide: ({ listing, startDate, endDate, className, ...otherProps }: OfferSlideProps) => React.JSX.Element;
export default OfferSlide;
