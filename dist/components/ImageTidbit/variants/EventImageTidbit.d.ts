import React from 'react';
import { ImageTidbitLayoutTemplateProps } from './ImageTidbitLayoutTemplate';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
export interface EventImageTidbitProps extends ImageTidbitLayoutTemplateProps, Pick<SVSharedCollectionTypeBase, 'category' | 'venue' | 'nextDate'> {
}
declare const EventImageTidbit: ({ heading, className, favoritesKey, category, venue, nextDate, ref, ...otherProps }: EventImageTidbitProps) => React.JSX.Element;
export default EventImageTidbit;
