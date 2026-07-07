import React from 'react';
import { LEODetailLayoutProps } from '../layout/LEODetailLayout/LEODetailLayout';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
type LodgingDetailProps = Pick<SVSharedCollectionTypeBase, 'description' | 'address' | 'phone' | 'phoneTollFree' | 'email' | 'region' | 'category' | 'websiteUrl' | 'tripAdvisor' | 'social' | 'longitude' | 'latitude' | 'amenities' | 'meetingFacilities' | 'similar'> & LEODetailLayoutProps;
declare const LodgingDetail: ({ description, region, category, address, phone, phoneTollFree, email, websiteUrl, tripAdvisor, social, longitude, latitude, amenities, meetingFacilities, similar, sidebarChildren, headerChildren, accordionTabs, className, ...otherProps }: LodgingDetailProps) => React.JSX.Element;
export default LodgingDetail;
