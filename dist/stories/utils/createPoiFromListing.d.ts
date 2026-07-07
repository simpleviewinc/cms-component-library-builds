import React from 'react';
import { ListingType } from '../../types/LEO/ListingType';
export declare function createPoiFromListing({ listing, icon, subtitle, }: {
    listing: ListingType;
    icon?: React.ReactNode;
    subtitle?: (listing: ListingType) => string | undefined;
}): {
    id: string | number;
    latitude: number;
    longitude: number;
    title: string;
    icon: React.ReactNode;
    slideProps: {
        asset: import("../../types/shared").ImageType | undefined;
        subtitle: string | undefined;
    };
};
