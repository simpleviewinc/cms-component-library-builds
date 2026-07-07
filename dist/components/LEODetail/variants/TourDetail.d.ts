import React from 'react';
import { LEODetailLayoutProps } from '../layout/LEODetailLayout/LEODetailLayout';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
type TourDetailProps = Pick<SVSharedCollectionTypeBase, 'description' | 'address' | 'phone' | 'phoneTollFree' | 'email' | 'region' | 'category' | 'websiteUrl' | 'duration' | 'hoursOfOperation' | 'tripAdvisor' | 'social' | 'longitude' | 'latitude'> & LEODetailLayoutProps;
declare const TourDetail: ({ description, address, phone, phoneTollFree, email, region, category, websiteUrl, duration, hoursOfOperation, tripAdvisor, social, longitude, latitude, sidebarChildren, headerChildren, accordionTabs, className, ...otherProps }: TourDetailProps) => React.JSX.Element;
export default TourDetail;
