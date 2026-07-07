import React from 'react';
import { LEOSlideLayoutProps } from '../layout/LEOSlideLayout';
import { LEOMapButtonProps } from './LEOSlideMapButton';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
type AttractionSlideProps = LEOSlideLayoutProps & Partial<Pick<LEOMapButtonProps, 'onViewOnMapClick'>> & Pick<SVSharedCollectionTypeBase, 'category' | 'region' | 'tripAdvisor'>;
declare const AttractionSlide: ({ id, category, region, tripAdvisor, onViewOnMapClick, className, ...otherProps }: AttractionSlideProps) => React.JSX.Element;
export default AttractionSlide;
