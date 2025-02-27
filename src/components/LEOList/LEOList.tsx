import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './LEOList.module.css';

// TODO: Delete `aria-label` and `sanitizedArgs` if not needed
// TODO: Swap `SVComponent` with `SVComponentWithChildren` if needed
// TODO: Delete all `TODO` comments in file.

export type LEOListProps = {
  /**
  * Controls whether the map is shown
  */
  showMap?: boolean;
  /**
   * Controls whether to show the date range and guest count controls for Book Direct
   */
  useBookDirect?: boolean;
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
const LEOList = forwardRef<HTMLDivElement, LEOListProps>(
	function LEOList({ className = '', ...otherProps }, ref) {
		const classes = getClasses({
			classes: ['leo-list', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		const ariaLabel = otherProps?.['aria-label'];
		const sanitizedArgs = { ...otherProps };
		delete sanitizedArgs['aria-label'];

		return (
			<ErrorBoundary name='LEOList'>
				<div
					ref={ref}
					className={classes}
					{...sanitizedArgs}
				/>
			</ErrorBoundary>
		);
	},
);

export default LEOList;
