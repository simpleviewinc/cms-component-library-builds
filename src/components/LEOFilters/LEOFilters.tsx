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
	location: lazy(() => import('./controls/LocationControl')),
	pricescale: lazy(() => import('./controls/PriceScaleControl')),
	guestdropdown: lazy(
		() => import('./controls/GuestDropdownControl'),
	),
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
 * - `title`: The text displayed above the filter control in the UI, also used for the `key` prop.
 * - `uiControl`: The UI control type that should be used for the filter, can be one of the following:
 *   - `location`: A Distance and Address input
 *   - `search`: A search input
 *   - `text`: A text input
 *   - `textarea`: A textarea input
 *   - `select`: A Dropdown input
 *   - `toggle`: An on/off Toggle input
 *   - `slider`: A min/max Slider input
 *   - `checkbox`: A checkbox input
 *   - `radio`: A radio input
 *   - `daterange`: A date picker
 *   - `custom`: A custom filter component
 * - `onChange`: A callback function that is called when the filter control value changes, the new value is passed in as the only argument. (does not exist for custom filter components)
 * - `value`: The current value of the filter.
 *
 * The `uiControl` value determines what additional properties are valid for the filter control
 * and the data type of the filter value.
 *
 * For example, if `uiControl` is `search`, then all properties of the `<SearchInput>` component
 * are valid, and the `value` should be a string.
 *
 * For custom filter components, use the type `LEOFilterCustomControl<ControlProps>`,
 * where `ControlProps` is the props type of the custom control component.
 * See the "Custom Filters" story below for a code example.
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
						if (filterProps.uiControl === 'custom') {
							const rest = {
								...filterProps,
							};
							delete rest.title;
							delete rest.hideTitle;
							delete rest.uiControl;
							delete rest.component;

							const CustomControl = filterProps.component;

							if (!CustomControl) {
								return null;
							}

							return (
								<div
									className={`leo-filter-control ${filterProps.uiControl}`}
									key={filterProps.title}
								>
									{!!filterProps.title &&
										!filterProps.hideTitle && (
											<div
												className={`${styles['filter-label']} leo-filter-label`}
											>
												{filterProps.title}
											</div>
										)}
									<CustomControl {...rest} />
								</div>
							);
						}

						const Control:
							| React.LazyExoticComponent<
									(props: LEOFilter) => JSX.Element
							  >
							| undefined =
							filterControlsMap[
								filterProps.uiControl as keyof typeof filterControlsMap
							];

						if (!Control) {
							return null;
						}

						const rest = {
							...filterProps,
						};
						delete rest.title;
						delete rest.hideTitle;
						delete rest.uiControl;
						delete rest.component;

						return (
							<Suspense
								key={filterProps.title}
								fallback={<div aria-busy='true' />}
							>
								<div
									className={`leo-filter-control ${filterProps.uiControl}`}
								>
									{!!filterProps.title &&
										!filterProps.hideTitle && (
											<div
												className={`${styles['filter-label']} leo-filter-label`}
											>
												{filterProps.title}
											</div>
										)}
									<Control {...rest} />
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
