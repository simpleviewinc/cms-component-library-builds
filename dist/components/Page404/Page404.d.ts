import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
import { type RowsProps } from '../Rows';
import { type SearchInputProps } from '../SearchInput';
export type Page404Props = {
    /**
     * Title of the page.
     */
    title?: string;
    /**
     * Text below the title.
     */
    subtitle?: string;
    /**
     * The props for the rows component. If not provided, the rows will not display.
     */
    rowProps?: RowsProps;
    /**
     * Search query string for default search value.
     */
    searchQuery?: string;
    /**
     * Callback function to run when search query string changes. The search input will only render if this or `searchProps` are provided.
     */
    onSearchQueryChange?: (query: string) => void;
    /**
     * Search prop overrides. The search input will only render if this or `onSearchQueryChange` is provided.
     */
    searchProps?: SearchInputProps;
} & SVComponentWithRef;
/**
 * Page content to display when the user navigates to a non-existing url.
 */
declare const Page404: ({ title, subtitle, rowProps, searchQuery, onSearchQueryChange, searchProps, className, ref, ...otherProps }: Page404Props) => React.JSX.Element;
export default Page404;
