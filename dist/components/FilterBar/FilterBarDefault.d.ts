import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
import type { LEOFilter } from '../LEOFilters';
export type FilterBarPageTypes = 'listings' | 'events' | 'offers';
export type SelectedFiltersTypes = {
    id: string;
    label: string;
    subId?: string;
};
export type FilterBarDefaultProps = {
    /**
     * Determines which filters to display.
     */
    pageType: FilterBarPageTypes;
    /**
     * The number of LEO Slides displayed.
     */
    resultCount: number;
    /**
     * The full filter set to display.
     */
    filters: LEOFilter[];
    /**
     * An array of the selected filters to display as tags.
     */
    selectedFilters: SelectedFiltersTypes[] | [];
    /**
     * Function to handle clearing all filters
     */
    onFiltersClear?: () => void;
    /**
     * Function to handle clearing all filters
     */
    onFilterRemove?: (id: string, subid?: string) => void;
    /**
     * React state setter for the filter overlay visibility.
     */
    setFilterOverlayOpen: React.Dispatch<React.SetStateAction<boolean>>;
    /**
     * Will display the Book Direct variant, only if the `pageType` is also set to `listing`.
     */
    useBookDirect: boolean;
} & SVComponentWithRef;
declare const FilterBarDefault: ({ pageType, resultCount: count, selectedFilters, filters, onFiltersClear, onFilterRemove, setFilterOverlayOpen, useBookDirect, className, ref, ...args }: FilterBarDefaultProps) => React.JSX.Element;
export default FilterBarDefault;
