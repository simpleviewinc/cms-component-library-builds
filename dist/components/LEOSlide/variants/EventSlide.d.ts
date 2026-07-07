import React from 'react';
import { LEOSlideLayoutProps } from '../layout/LEOSlideLayout';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
type EventSlideProps = LEOSlideLayoutProps & Pick<SVSharedCollectionTypeBase, 'nextDate' | 'venue' | 'category' | 'tickets'>;
declare const EventSlide: ({ nextDate, venue, category, tickets, className, ...otherProps }: EventSlideProps) => React.JSX.Element;
export default EventSlide;
