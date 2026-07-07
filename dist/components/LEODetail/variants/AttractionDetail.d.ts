import React from 'react';
import { LEODetailLayoutProps } from '../layout/LEODetailLayout/LEODetailLayout';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
type AttractionDetailProps = Pick<SVSharedCollectionTypeBase, 'id' | 'description' | 'address' | 'phone' | 'phoneTollFree' | 'email' | 'region' | 'category' | 'websiteUrl' | 'hoursOfOperation' | 'tripAdvisor' | 'social' | 'longitude' | 'latitude' | 'amenities' | 'meetingFacilities' | 'similar'> & LEODetailLayoutProps;
declare const AttractionDetail: ({ description, region, category, address, phone, phoneTollFree, email, websiteUrl, hoursOfOperation, tripAdvisor, social, longitude, latitude, amenities, meetingFacilities, sidebarChildren, headerChildren, accordionTabs, className, similar, ...otherProps }: AttractionDetailProps) => React.JSX.Element;
export default AttractionDetail;
