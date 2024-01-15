import React, { useState, forwardRef, useEffect } from 'react';
import { SVComponentWithChildren } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './LineClamp.module.css';
import ErrorBoundary from '../ErrorBoundary';

export type LineClampProps = {
	/**
	 * The number of lines to display.
	 */
	maxLine?: number;
} & SVComponentWithChildren &
	React.HTMLAttributes<HTMLDivElement>;

const LineClamp = forwardRef<HTMLDivElement, LineClampProps>(
	function LineClamp(
		{
			children,
			maxLine = 1,
			className = '',
			...props
		},
		ref,
	) {
		const classes = getClasses({
			classes: ['line-clamp', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		const [isLoaded, setIsLoaded] = useState(false);

		useEffect(() => {
			if (!children) return;
			if (!isLoaded) {
				if (
					!document?.fonts ||
					document?.fonts?.status === 'loaded'
				) {
					setIsLoaded(true);
				} else {
					document.fonts.onloadingdone = () => {
						setIsLoaded(true);
					};
				}
			}
		}, [children, maxLine, isLoaded]);

		return (
			<ErrorBoundary name='LineClamp'>
				<div
					ref={ref}
					className={classes}
					style={{ WebkitLineClamp: maxLine }}
					{...props}
				>
					{children}
				</div>
			</ErrorBoundary>
		);
	},
);

export default LineClamp;
