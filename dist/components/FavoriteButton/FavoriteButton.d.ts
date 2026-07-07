import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
export type FavoritesData = {
    [type: string]: string[];
};
export type FavoriteButtonProps = {
    /**
     * The category and id of the favorited LEO listing.
     */
    favoritesData: {
        type: string;
        id: number | string;
    };
    /**
     * Sets the visual style of the button. `'light'` will give the button a light background with a dark icon, `'dark'` a dark background with a light icon. Defaults to `'dark'`.
     */
    variant?: 'light' | 'dark';
} & SVComponentWithRef<'button'>;
/**
 * The `FavoriteButton` component is a button that can be used to toggle a "favorited" state.
 *
 * It is a wrapper around the `<button>` element, so it accepts
 * all of the same native props as a button. This means that props
 * like `onClick` are handled natively and without intervention,
 * with the exception of `aria-label` which is being set automatically,
 * but can be overridden if needed.
 */
declare const FavoriteButton: ({ favoritesData, variant, className, ref, ...args }: FavoriteButtonProps) => React.JSX.Element;
export default FavoriteButton;
