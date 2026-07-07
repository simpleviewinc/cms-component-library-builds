import React from 'react';
import { CoverLayoutTemplateProps } from './CoverLayoutTemplate';
import type { SVSharedCollectionTypeBase } from '../../../types/shared';
export interface EventCoverProps extends CoverLayoutTemplateProps, Pick<SVSharedCollectionTypeBase, 'category' | 'venue' | 'nextDate'> {
}
declare const EventCover: ({ heading, className, favoritesKey, venue, nextDate, category, ref, ...otherProps }: EventCoverProps) => React.JSX.Element;
export default EventCover;
