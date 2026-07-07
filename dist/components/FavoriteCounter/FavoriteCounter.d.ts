import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
import { IconProps } from '../Icon';
export type FavoriteCounterProps = {
    /**
     * The number of items the user has favorited for their trip
     */
    numberOfFavorites?: number;
    /**
     * An optional URL for the Favorites/Trip Builder page. Defaults to `'/tripbuilder/'`
     */
    favoritesPageUrl?: string;
    /**
     * An option to pass in custom icon settings to override the default outlined heart
     */
    icon?: IconProps;
    /**
     * Aria label attribute for screen readers. Default value is `'go to Favorites page'`
     */
    'aria-label'?: string;
} & SVComponentWithRef<'a'>;
/**
 * The Favorite Counter component provides a link to the Favorites page along with a count of the current number of items the user has favorited for their trip. If there are no items favorited, the link is removed.
 */
declare const FavoriteCounter: ({ className, numberOfFavorites, favoritesPageUrl, icon, ref, ...otherProps }: FavoriteCounterProps) => React.JSX.Element;
export default FavoriteCounter;
