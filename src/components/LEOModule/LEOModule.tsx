import React, { forwardRef, useMemo } from 'react';
import { getClasses } from '../../lib/componentLib';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import styles from './LEOModule.module.css';

export type LEOModuleProps = {
	/**
	 * Sets the module type to display.
	 */
	type: 'listings' | 'events' | 'offers';
} & SVComponent &
	React.HTMLAttributes<HTMLDivElement>;

/**
 * The LEO Module sets the LEO type to display.
 */

const LEOModule = forwardRef<HTMLDivElement, LEOModuleProps>(
	function LEOModule(
		{
			type,
			className = '',
			...args
		},
		ref,
	) {
		const classes = getClasses({
			classes: [
				'leo-module',
				type,
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		const resolveLEOType = useMemo(() => {
			switch (type) {
				case 'listings':
					return (
						<>
							This is the LEO module - {type} has been
							selected
						</> // placeholder for actual leo listings component
					);
				case 'events':
					return (
						<>
							This is the LEO module - {type} has been
							selected
						</> // placeholder for actual three column nav component
					);
				case 'offers':
					return (
						<>
							This is the LEO module - {type} has been
							selected
						</> // placeholder for actual simple nav component
					);
				default:
					return <div>{/** No type found for module */}</div>;
			}
		}, [type]);

		return (
			<ErrorBoundary name='LEO Module'>
				<div
					className={classes}
					ref={ref}
					{...args}
				>
					{resolveLEOType}
				</div>
			</ErrorBoundary>
		);
	},
);
export default LEOModule;
