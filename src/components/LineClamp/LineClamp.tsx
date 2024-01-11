import React, { useState, forwardRef, useEffect } from 'react';
import LinesEllipsis from 'react-lines-ellipsis';
import responsiveHOC from 'react-lines-ellipsis/lib/responsiveHOC';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './LineClamp.module.css';
import ErrorBoundary from '../ErrorBoundary';

export type LineClampProps = {
  /**
	 * The number of lines to display.
	 */
	numLines?: number;
  /**
	 * The method to determine to clamp the line by letter or word.
	 */
  basedOn?: 'letters' | 'words';
  /**
	 * The string to insert at the end of the clamped line, such as `...`. THe default is `...`
	 */
  trailingSymbol?: string;
  /**
	 * The string to apply the line clamp to.
	 */
  children: string
} & SVComponent &
  React.HTMLAttributes<HTMLDivElement>;

const LineClamp = forwardRef<HTMLDivElement, LineClampProps>(
  function LineClamp(
    {
      children,
      numLines = 1,
      basedOn = 'words',
      trailingSymbol = '...',
      className = '',
      ...props
    },
    ref,
  ) {
    const classes = getClasses({
      classes: [
        'line-clamp',
        ...className.trim().split(' '),
      ],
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
    }, [
      children,
      numLines,
      isLoaded,
    ]);

    return (
      <ErrorBoundary name='LineClamp'>
        <div
          ref={ref}
          className={classes}
					{...props}
        >
          <ResponsiveEllipsis
            text={children}
            maxLine={numLines}
            ellipsis={trailingSymbol}
            trimRight
            basedOn={basedOn}
          />
        </div>
      </ErrorBoundary>
    );
  }
);

export default LineClamp;