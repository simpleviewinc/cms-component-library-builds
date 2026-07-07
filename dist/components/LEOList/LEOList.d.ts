import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
import { LEOFilter } from '../LEOFilters';
import { FilterBarProps } from '../FilterBar';
import { PaginatedSlidesProps } from '../PaginatedSlides';
export type LEOListProps = {
    /**
     * Controls whether the map is shown
     */
    showMap?: boolean;
    /**
     * Filter controls
     */
    filters?: LEOFilter[];
    /**
     * Children to display in the sponsored results area
     */
    sponsoredResults?: React.ReactNode;
    /**
     * Children to display in the results area
     */
    results?: React.ReactNode;
    /**
     * Children to display in the map area
     */
    map?: React.ReactNode;
    /**
     * Arguments for the Filter Bar component
     */
    filterBarArgs?: Omit<FilterBarProps, 'children' | 'isFilterOverlayOpen' | 'setIsFilterOverlayOpen'>;
    /**
     * Arguments for the Paginated Slides component
     */
    paginatedSlidesArgs?: Omit<PaginatedSlidesProps, 'children'>;
    /**
     * Function to handle clearing all filters
     */
    onFiltersClear?: () => void;
    /**
     * React state for handling map open state on mobile/tablet
     */
    isMapVisible?: boolean;
    /**
     * React state setter for handling map open state on mobile/tablet
     */
    setIsMapVisible?: React.Dispatch<React.SetStateAction<boolean>>;
} & Omit<SVComponentWithRef, 'results'>;
/**
 * The LEO List component displays a searchable list of Listings, Events, or Offers.
 */
declare const LEOList: ({ className, showMap, filters, sponsoredResults, results, map, filterBarArgs, paginatedSlidesArgs, onFiltersClear, isMapVisible: isMapVisibleArg, setIsMapVisible: setIsMapVisibleArg, ref, ...otherProps }: LEOListProps) => React.JSX.Element;
export default LEOList;
