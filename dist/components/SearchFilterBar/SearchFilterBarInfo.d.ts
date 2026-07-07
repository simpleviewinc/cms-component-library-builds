import React from 'react';
import { SearchFilterBarFilterButton } from './SearchFilterBarTypes';
interface SearchFilterBarInfoProps {
    selectedFilter?: SearchFilterBarFilterButton;
    isDefaultFilter?: boolean;
    mobileVariant?: boolean;
}
declare const SearchFilterBarInfo: ({ selectedFilter, isDefaultFilter, mobileVariant, }: SearchFilterBarInfoProps) => React.JSX.Element | null;
export default SearchFilterBarInfo;
