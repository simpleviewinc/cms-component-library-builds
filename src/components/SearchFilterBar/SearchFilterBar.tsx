import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './SearchFilterBar.module.css';

// TODO: Delete `aria-label` and `sanitizedArgs` if not needed
// TODO: Swap `SVComponent` with `SVComponentWithChildren` if needed
// TODO: Delete all `TODO` comments in file.

export type SearchFilterBarProps = {
  /**
   * Aria label attribute for screen readers
   */
  'aria-label'?: string;
} & SVComponent &
  React.HtmlHTMLAttributes<HTMLDivElement>;

// TODO: Describe the component below. This description acts as Storybook documentation.
/**
 * 
 */
const SearchFilterBar = forwardRef<HTMLDivElement, SearchFilterBarProps>(
  function SearchFilterBar({ className = '', ...otherProps }, ref) {
    const classes = getClasses({
      classes: ['search-filter-bar', ...className.trim().split(' ')],
      cssModules: [styles],
    });

    const ariaLabel = otherProps?.['aria-label'];
    const sanitizedArgs = { ...otherProps };
    delete sanitizedArgs['aria-label'];

    return (
      <ErrorBoundary name='SearchFilterBar'>
        <div
          ref={ref}
          className={classes}
          {...sanitizedArgs}
        />
      </ErrorBoundary>
    );
  },
);

export default SearchFilterBar;
