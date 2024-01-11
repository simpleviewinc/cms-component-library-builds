import React, { useState, forwardRef, useEffect } from 'react';
import LinesEllipsis, {
	ReactLinesEllipsisProps,
} from 'react-lines-ellipsis';
import responsiveHOC from 'react-lines-ellipsis/lib/responsiveHOC';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './LineClamp.module.css';
import ErrorBoundary from '../ErrorBoundary';

export type LineClampProps = {
	/**
	 * The string to apply the line clamp to.
	 */
	children: string;
} & SVComponent &
	Omit<ReactLinesEllipsisProps, 'onReflow'> &
	React.HTMLAttributes<HTMLDivElement>;

const LineClamp = forwardRef<HTMLDivElement, LineClampProps>(
	function LineClamp(
		{
			children,
			maxLine = 1,
			basedOn = 'words',
			ellipsis = '...',
			className = '',
			trimRight = true,
			...props
		},
		ref,
	) {
		const classes = getClasses({
			classes: ['line-clamp', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		const ResponsiveEllipsis = responsiveHOC()(LinesEllipsis);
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
					{...props}
				>
					<ResponsiveEllipsis
						text={children}
						maxLine={maxLine}
						ellipsis={ellipsis}
						trimRight={trimRight}
						basedOn={basedOn}
					/>
				</div>
			</ErrorBoundary>
		);
	},
);

export default LineClamp;
