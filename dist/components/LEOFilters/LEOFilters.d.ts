import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
import { LEOFilter } from './types';
export type LEOFiltersProps = {
    /**
     * Filter controls
     */
    filters: LEOFilter[];
} & SVComponentWithRef;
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
declare const LEOFilters: ({ filters, className, ref, ...otherProps }: LEOFiltersProps) => React.JSX.Element;
export default LEOFilters;
