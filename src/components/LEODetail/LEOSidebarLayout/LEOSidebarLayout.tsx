import React, { forwardRef } from 'react';
import ErrorBoundary from '../../ErrorBoundary';
import { SVComponentWithChildren } from '../../../types/shared';
import { getClasses } from '../../../lib/componentLib';
import styles from './LEOSidebarLayout.module.css';

export type LEOSidebarLayoutProps = SVComponentWithChildren &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * To be used in the LEO Detail component. This is the layout for the contact info and other similar content of a LEO detail page.
 */

const LEOSidebarLayout = forwardRef<HTMLDivElement, LEOSidebarLayoutProps>(
  function LEOSidebarLayout({ children, className = '', ...otherProps }, ref) {
    const classes = getClasses({
      classes: ['leo-sidebar-layout', ...className.trim().split(' ')],
      cssModules: [styles],
    });

    return (
      <ErrorBoundary name='LEOSidebarLayout'>
        <div
          ref={ref}
          className={classes}
          {...otherProps}
        >
          {children}
        </div>
      </ErrorBoundary>
    );
  },
);

export default LEOSidebarLayout;
