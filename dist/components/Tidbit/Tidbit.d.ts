import React from 'react';
import { SVComponentWithRef, DiscriminatedComponentUnion } from '../../types/shared';
export declare const tidbitComponentMap: {
    readonly default: ({ heading, className, subtitle, ref, ...otherProps }: import("./variants/DefaultTidbit").DefaultTibitProps) => React.JSX.Element;
    readonly lodging: ({ heading, className, category, rating, ref, ...otherProps }: import("./variants/LodgingTidbit").LodgingTidbitProps) => React.JSX.Element;
    readonly attraction: ({ heading, className, region, rating, ref, ...otherProps }: import("./variants/AttractionTidbit").AttractionTidbitProps) => React.JSX.Element;
    readonly blog: ({ heading, className, category, ref, ...otherProps }: import("./variants/BlogTidbit").BlogTidbitProps) => React.JSX.Element;
    readonly event: ({ heading, className, startDate, endDate, venue, ref, ...otherProps }: import("./variants/EventTidbit").EventTidbitProps) => React.JSX.Element;
    readonly offer: ({ heading, className, listing, startDate, endDate, ref, ...otherProps }: import("./variants/OfferTidbit").OfferTidbitProps) => React.JSX.Element;
    readonly restaurant: ({ heading, className, category, rating, ref, ...otherProps }: import("./variants/RestaurantTidbit").RestaurantTidbitProps) => React.JSX.Element;
    readonly tour: ({ heading, className, duration, ref, ...otherProps }: import("./variants/TourTidbit").TourTidbitProps) => React.JSX.Element;
    readonly trail: ({ heading, className, difficulty, ref, ...otherProps }: import("./variants/TrailTidbit").TrailTidbitProps) => React.JSX.Element;
};
export type TidbitProps = SVComponentWithRef<'article'> & DiscriminatedComponentUnion<typeof tidbitComponentMap>;
/**
 * The Tidbit component renders a subtitle, title, and description with a link, along with any pertinent information specific to the data type, such as trail difficulty or tour length.
 */
declare const Tidbit: ({ type, heading, className, ref, ...otherProps }: TidbitProps) => React.JSX.Element;
export default Tidbit;
