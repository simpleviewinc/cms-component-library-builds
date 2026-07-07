import React from 'react';
import { SVComponentWithChildrenAndRef } from '../../types/shared';
import type { FilterBarDefaultProps } from './FilterBarDefault';
export type FilterBarPageTypes = 'listings' | 'events' | 'offers';
export type FilterBarProps = {
    /**
     * Whether or not the filter overlay is open
     */
    isFilterOverlayOpen?: boolean;
    /**
     * React state setter for filter overlay open/close
     */
    setIsFilterOverlayOpen?: React.Dispatch<React.SetStateAction<boolean>>;
} & Omit<FilterBarDefaultProps, 'setFilterOverlayOpen'> & SVComponentWithChildrenAndRef;
/**
 * The Filter Bar visually represents and manages active filters, enhancing the overall usability of the LEO module.
 */
declare const FilterBar: ({ pageType, resultCount, selectedFilters, filters, useBookDirect, isFilterOverlayOpen, setIsFilterOverlayOpen, onFilterRemove, onFiltersClear, className, children, ref, ...args }: FilterBarProps) => React.JSX.Element;
export default FilterBar;
