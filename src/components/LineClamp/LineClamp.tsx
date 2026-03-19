import React from 'react';
import { SVComponentWithChildrenAndRef } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import ErrorBoundary from '../ErrorBoundary';
import styles from './LineClamp.module.css';

export type LineClampProps = {
	/**
	 * The number of lines to display.
	 */
	maxLine?: number;
} & SVComponentWithChildrenAndRef<'span'>;

/**
 * A utility component to clamp the number of lines of text.
 *
 * The CSS variable `--line-clamp-max-line-override` can be used to override the number of lines of text that are shown.
 */
const LineClamp = ({
	children,
	maxLine = 1,
	className = '',
	ref,
	...props
}: LineClampProps) => {
	const classes = getClasses({
		classes: ['line-clamp', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<ErrorBoundary name='LineClamp'>
			<span
				ref={ref}
				className={classes}
				style={
					{
						'--line-clamp-max-line': maxLine,
					} as React.CSSProperties
				}
				{...props}
			>
				{children}
			</span>
		</ErrorBoundary>
	);
};
export default LineClamp;
