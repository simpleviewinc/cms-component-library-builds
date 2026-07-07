import React from 'react';
import { LEODetailLayoutProps } from '../layout/LEODetailLayout/LEODetailLayout';
import { PriceRatingType } from '../../PriceScale';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
type RestaurantDetailProps = Pick<SVSharedCollectionTypeBase, 'description' | 'address' | 'phone' | 'phoneTollFree' | 'email' | 'region' | 'category' | 'websiteUrl' | 'hoursOfOperation' | 'tripAdvisor' | 'social' | 'longitude' | 'latitude' | 'amenities' | 'similar'> & {
    priceRating?: PriceRatingType;
} & LEODetailLayoutProps;
declare const RestaurantDetail: ({ description, address, phone, phoneTollFree, email, region, category, websiteUrl, priceRating, hoursOfOperation, tripAdvisor, social, longitude, latitude, amenities, similar, sidebarChildren, headerChildren, accordionTabs, className, ...otherProps }: RestaurantDetailProps) => React.JSX.Element;
export default RestaurantDetail;
