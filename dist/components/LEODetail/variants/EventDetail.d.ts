import React from 'react';
import { LEODetailLayoutProps } from '../layout/LEODetailLayout/LEODetailLayout';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
type EventDetailProps = Pick<SVSharedCollectionTypeBase, 'venue' | 'dateRange' | 'address' | 'phone' | 'phoneTollFree' | 'email' | 'websiteUrl' | 'description' | 'longitude' | 'latitude' | 'presentedBy' | 'recurrence' | 'time' | 'social'> & {
    price?: string;
} & LEODetailLayoutProps;
declare const EventDetail: ({ venue, dateRange, address, phone, phoneTollFree, email, websiteUrl, description, longitude, latitude, presentedBy, recurrence, time, social, price, sidebarChildren, headerChildren, accordionTabs, className, ...otherProps }: EventDetailProps) => React.JSX.Element;
export default EventDetail;
