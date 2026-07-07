import React from 'react';
import { LEOSlideLayoutProps } from '../layout/LEOSlideLayout';
import { LEOMapButtonProps } from './LEOSlideMapButton';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
type LodgingSlideProps = LEOSlideLayoutProps & Partial<Pick<LEOMapButtonProps, 'onViewOnMapClick'>> & Pick<SVSharedCollectionTypeBase, 'booking' | 'region' | 'category' | 'tripAdvisor' | 'bulletItems' | 'rateLabel'>;
declare const LodgingSlide: ({ id, booking, region, category, tripAdvisor, bulletItems, onViewOnMapClick, rateLabel, className, ...otherProps }: LodgingSlideProps) => React.JSX.Element;
export default LodgingSlide;
