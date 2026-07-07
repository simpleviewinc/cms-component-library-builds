import React from 'react';
import { LEOSlideLayoutProps } from '../layout/LEOSlideLayout';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
type TrailSlideProps = LEOSlideLayoutProps & Pick<SVSharedCollectionTypeBase, 'difficulty' | 'region' | 'category' | 'distance'>;
declare const TrailSlide: ({ difficulty, region, category, distance, className, ...otherProps }: TrailSlideProps) => React.JSX.Element;
export default TrailSlide;
