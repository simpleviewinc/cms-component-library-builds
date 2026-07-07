import React from 'react';
import { LEOSlideLayoutProps } from '../layout/LEOSlideLayout';
import { LEOMapButtonProps } from './LEOSlideMapButton';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
type RestaurantSlideProps = LEOSlideLayoutProps & Partial<Pick<LEOMapButtonProps, 'onViewOnMapClick'>> & Pick<SVSharedCollectionTypeBase, 'category' | 'region' | 'tripAdvisor' | 'price' | 'bulletItems'>;
declare const RestaurantSlide: ({ id, category, region, tripAdvisor, price, onViewOnMapClick, bulletItems, className, ...otherProps }: RestaurantSlideProps) => React.JSX.Element;
export default RestaurantSlide;
