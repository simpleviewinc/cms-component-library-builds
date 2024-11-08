/* eslint-disable no-case-declarations */

import React, { forwardRef, lazy, Suspense } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import { LEOFilter } from './types';
import styles from './LEOFilters.module.css';

const filterControlsMap = {
	search: lazy(() => import('./controls/SearchControl')),
	text: lazy(() => import('./controls/TextControl')),
	textarea: lazy(() => import('./controls/TextareaControl')),
	select: lazy(() => import('./controls/SelectControl')),
	toggle: lazy(() => import('./controls/ToggleControl')),
	slider: lazy(() => import('./controls/SliderControl')),
	checkbox: lazy(() => import('./controls/CheckboxControl')),
	radio: lazy(() => import('./controls/RadioControl')),
	daterange: lazy(() => import('./controls/DateRangeControl')),
	// TODO: location: lazy(() => import('./controls/LocationControl')),
} as const;

export type LEOFiltersProps = {
	/**
	 * Filter controls
	 */
	filters: LEOFilter[];
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * LEO Filters displays a list of programmatically defined filters.
 *
 * The `filters` prop should be an array of objects, each with the following properties:
 * - `title`: The text displayed above the filter control in the UI.
 * - `uiControl`: The UI control type that should be used for the filter.
 * - `onChange`: A callback function that is called when the filter control value changes, the new value is passed in as the only argument.
 * - `value`: The current value of the filter.
 *
 * The `uiControl` value determines what additional properties are valid for the filter control
 * and the data type of the filter value.
 *
 * For example, if `uiControl` is `search`, then all properties of the `<SearchInput>` component
 * are valid, and the `value` should be a string.
 *
 * For custom components, use the type `LEOFilterCustomControl<ComponentPropsType, DataType>`, for example:
 *
 * ```tsx
 * const [myValue, setMyValue] = useState<string>('');
 *
 * const myCustomFilter: LEOFilterCustomControl<{ val: string }, string> = {
 *   title: 'Custom Filter',
 *   value: myValue,
 *   component: ({ val }) => <input type="text" defaultValue={val} onChange={e => setMyValue(e.target.value)} />,
 * };
 * ```
 *
 * __Note:__ `onChange` does nothing when using custom controls, it is up to the custom component to handle change events.
 */
const LEOFilters = forwardRef<HTMLDivElement, LEOFiltersProps>(
	function LEOFilters(
		{ filters, className = '', ...otherProps },
		ref,
	) {
		const classes = getClasses({
			classes: ['leo-filters', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		return (
			<ErrorBoundary name='LEOFilters'>
				<div
					ref={ref}
					className={classes}
					{...otherProps}
				>
					{filters.map((filterProps) => {
						const isCustom =
							filterProps.uiControl === 'custom';

						const Control = isCustom
							? filterProps.component
							: filterControlsMap[filterProps.uiControl];

						if (!Control) {
							return null;
						}

						return (
							<Suspense
								key={filterProps.title}
								fallback={<div />}
							>
								<div
									className={`leo-filter-control ${filterProps.uiControl}`}
								>
									{!!filterProps.title && (
										<div
											className={`${styles['filter-label']} leo-filter-label`}
										>
											{filterProps.title}
										</div>
									)}
									<Control {...filterProps} />
								</div>
							</Suspense>
						);
					})}
				</div>
			</ErrorBoundary>
		);
	},
);

export default LEOFilters;
