import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
import { SearchFilterBarFilterButton } from './SearchFilterBarTypes';
export type SearchFilterBarProps = {
    /**
     * Defines the possible data types to filter on
     */
    filterButtons?: SearchFilterBarFilterButton[];
    /**
     * Programmatic name of the active filter button
     */
    selectedFilterButton?: SearchFilterBarFilterButton['name'];
    /**
     * Programmatic name of the default filter button
     */
    defaultFilterButton?: SearchFilterBarFilterButton['name'];
    /**
     * Callback function to run when a filter button is clicked
     */
    onFilterButtonChange?: (name?: string) => void;
    /**
     * Search query string
     */
    query?: string;
    /**
     * Callback function to run when search query string changes
     */
    onQueryChange?: (query: string) => void;
    /**
     * When true, displays a submit button and only triggers `onQueryChange` when
     * the button is clicked or Enter is pressed, rather than on every keystroke.
     * When false (default), search updates automatically as the user types.
     */
    showSearchSubmitButton?: boolean;
} & SVComponentWithRef;
/**
 * The Search Filter Bar adds user controls and filters to the search results page
 */
declare const SearchFilterBar: ({ filterButtons, selectedFilterButton, defaultFilterButton, showSearchSubmitButton, onFilterButtonChange, query, onQueryChange, className, ref, ...otherProps }: SearchFilterBarProps) => React.JSX.Element;
export default SearchFilterBar;
