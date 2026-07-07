import React from 'react';
import { LEODetailLayoutProps } from '../layout/LEODetailLayout/LEODetailLayout';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
type OfferDetailProps = Pick<SVSharedCollectionTypeBase, 'venue' | 'dateRange' | 'address' | 'phone' | 'phoneTollFree' | 'email' | 'websiteUrl' | 'description' | 'longitude' | 'latitude'> & LEODetailLayoutProps;
declare const OfferDetail: ({ venue, dateRange, address, phone, phoneTollFree, email, websiteUrl, description, longitude, latitude, sidebarChildren, headerChildren, accordionTabs, className, ...otherProps }: OfferDetailProps) => React.JSX.Element;
export default OfferDetail;
