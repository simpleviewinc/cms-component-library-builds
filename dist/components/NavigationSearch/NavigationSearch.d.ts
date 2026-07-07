import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
export type NavigationSearchProps = {
    /**
     * Custom ref to be applied to the search input. Can be used to grab the input value.
     */
    searchInputRef?: React.RefObject<HTMLInputElement | null>;
    /**
     * Value for the search input.
     */
    searchValue?: string;
    /**
     * onChange handler for the search input.
     */
    searchOnChange?: React.ChangeEventHandler<HTMLInputElement>;
    /**
     * Name of the search input field. Defaults to `'site-search'`.
     */
    searchName?: string;
    /**
     * The option to hide or display the search submit button.
     */
    showSearchSubmitButton?: boolean;
} & SVComponentWithRef;
/**
 * The Navigation Search component is used in desktop header navigations to hide a search input until the user toggles it.
 *
 * CSS variables used:
 * - `--nav-search-space-bottom`: space below the toggle (🔍) button; used to position the search input container
 * - `--nav-search-space-right`: space to the right of the toggle (🔍) button; used to position the search input container
 * - `--search-toggle-color-override`: Overrides the toggle (🔍) button icon color
 */
declare const NavigationSearch: ({ searchInputRef, searchValue, searchOnChange, searchName, showSearchSubmitButton, className, ref, ...otherProps }: NavigationSearchProps) => React.JSX.Element;
export default NavigationSearch;
