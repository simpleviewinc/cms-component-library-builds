// Required for showing sub-component code properly in Storybook code example
/* eslint-disable react/no-unstable-nested-components */

import React from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import LEOFilters, { type LEOFiltersProps } from './LEOFilters';
import { LEOFilter, LEOFilterCustomControl } from './types';
import Button from '../Button';

export default {
	title: 'UI Controls/LEO/Filters',
	component: LEOFilters,
} as Meta<typeof LEOFilters>;

const exampleFilters: LEOFilter[] = [
	{
		uiControl: 'location',
		title: 'Location',
		distance: {
			label: 'Distance',
			labelHidden: true,
			name: 'distance',
			options: [
				{
					label: 'Any Distance',
					value: 'any',
				},
				{
					label: '5 Miles',
					value: '5',
				},
				{
					label: '10 Miles',
					value: '10',
				},
			],
		},
		address: {
			label: 'Address',
			labelHidden: true,
			name: 'address',
			placeholder: 'Address...',
		},
		value: {
			distance: 'any',
			address: '',
		},
	},
	{
		uiControl: 'search',
		title: 'Search',
		placeholder: 'Search...',
		label: 'Search',
		labelHidden: true,
		name: 'search',
		value: '',
	},
	{
		uiControl: 'text',
		title: 'Text',
		placeholder: 'Text...',
		label: 'Text',
		labelHidden: true,
		name: 'text',
		value: '',
	},
	{
		uiControl: 'textarea',
		title: 'Textarea',
		placeholder: 'Textarea...',
		label: 'Textarea',
		labelHidden: true,
		name: 'textarea',
		value: '',
	},
	{
		uiControl: 'select',
		title: 'Select',
		label: 'Select',
		labelHidden: true,
		placeholder: 'Select...',
		isClearable: true,
		name: 'select',
		options: [
			{
				label: 'Option 1',
				value: '1',
			},
			{
				label: 'Option 2',
				value: '2',
			},
			{
				label: 'Option 3',
				value: '3',
			},
		],
		value: '',
	},
	{
		uiControl: 'toggle',
		title: 'Toggle',
		label: 'Toggle',
		name: 'toggle',
		value: false,
	},
	{
		id: 'slider',
		uiControl: 'slider',
		title: 'Slider',
		label: 'Slider',
		showLabel: false,
		startName: 'start',
		endName: 'end',
		showInputs: true,
		prefix: '$',
		minInputText: 'Min Price',
		maxInputText: 'Max Price',
		value: {
			startingValue: 0,
			endingValue: 100,
		},
	},
	{
		uiControl: 'checkbox',
		title: 'Checkbox',
		variant: 'lg',
		value: [
			{
				label: 'Checkbox 1',
				name: 'checkbox-1',
				value: true,
			},
			{
				label: 'Checkbox 2',
				name: 'checkbox-2',
				value: false,
			},
			{
				label: 'Checkbox 3',
				name: 'checkbox-3',
				value: false,
			},
			{
				label: 'Checkbox 4',
				name: 'checkbox-4',
				value: false,
			},
		],
	},
	{
		uiControl: 'radio',
		title: 'Radio',
		sizeVariant: 'lg',
		variant: 'default',
		groupName: 'radio-group',
		value: [
			{
				label: 'Radio 1',
				name: 'radio-1',
				value: true,
			},
			{
				label: 'Radio 2',
				name: 'radio-2',
				value: false,
			},
			{
				label: 'Radio 3',
				name: 'radio-3',
				value: false,
			},
			{
				label: 'Radio 4',
				name: 'radio-4',
				value: false,
			},
		],
	},
	{
		uiControl: 'radio',
		title: 'Radio as Buttons',
		sizeVariant: 'lg',
		variant: 'button',
		groupName: 'radio-group-buttons',
		clearable: true,
		value: [
			{
				label: 'Today',
				name: 'radio-today',
				value: false,
			},
			{
				label: 'Tomorrow',
				name: 'radio-tomorrow',
				value: false,
			},
			{
				label: 'This Weekend',
				name: 'radio-weekend',
				value: false,
			},
			{
				label: 'This Week',
				name: 'radio-week',
				value: true,
			},
			{
				label: 'This Month',
				name: 'radio-month',
				value: false,
				disabled: true,
			},
		],
	},
	{
		uiControl: 'daterange',
		title: 'Date Range',
		value: {
			startDate: '2024-01-04T00:00:00-07:00',
			endDate: '2024-01-10T00:00:00-07:00',
		},
	},
	{
		uiControl: 'pricescale',
		variant: 'lg',
		title: 'Price Scale',
		value: [],
	},
	{
		uiControl: 'guestdropdown',
		title: 'Guest Dropdown',
		value: {
			startDate: '2024-01-04T00:00:00-07:00',
			endDate: '2024-01-10T00:00:00-07:00',
			guestCount: 2,
		},
	},
];

const Template: StoryFn<typeof LEOFilters> = (args) => (
	<LEOFilters {...args} />
);

export const Default = Template.bind({});
Default.args = {
	filters: exampleFilters,
};

export const ValueTracking: StoryFn<typeof LEOFilters> = ({
	filters,
	...args
}: LEOFiltersProps) => {
	const [state, setState] = React.useState<LEOFilter[]>([]);

	React.useEffect(() => {
		filters.forEach((filter, idx) => {
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			const onChange = (value: any) => {
				setState((prev) => {
					const newFilters = [...prev];
					newFilters[idx].value = value;
					return newFilters;
				});
			};

			if (filter.uiControl !== 'custom') {
				// eslint-disable-next-line no-param-reassign
				filter.onChange = onChange;
			}
		});

		setState(filters);
	}, [filters]);

	return (
		<div
			style={{
				display: 'grid',
				width: '100%',
				gridTemplateColumns: '1fr 1fr',
				gridTemplateRows: '1fr',
				gap: '1rem',
			}}
		>
			<LEOFilters
				filters={state}
				{...args}
			/>
			<div
				style={{
					padding: '1rem',
					backgroundColor: '#eee',
					border: '1px solid #000',
					overflowX: 'auto',
				}}
			>
				<h2>Tracked Values</h2>
				<p>
					This is the current value of each filter as reported
					by the <code>onChange</code> events.
				</p>
				<pre>
					<code>
						{JSON.stringify(
							state.map(({ title, value }) => ({
								title,
								value,
							})),
							null,
							2,
						)}
					</code>
				</pre>
			</div>
		</div>
	);
};

ValueTracking.args = {
	filters: exampleFilters,
};

ValueTracking.parameters = {
	docs: {
		source: {
			type: 'code',
		},
	},
};

export const CustomFilters: StoryFn<typeof LEOFilters> = ({
	filters: _filters,
	...args
}: LEOFiltersProps) => {
	// State to track the value of the custom filter
	const [myValue, setMyValue] = React.useState(0);

	// Custom component prop types
	type MyCustomFilterProps = {
		value: number;
		setValue: React.Dispatch<React.SetStateAction<number>>;
	};

	// Custom component definition
	const MyCustomFilterComponent = ({
		value,
		setValue,
	}: MyCustomFilterProps) => (
		<div>
			<Button
				type='button'
				onClick={() => setValue(value + 1)}
			>
				Click to Add ({value})
			</Button>
		</div>
	);

	// Custom filter definition
	const myCustomFilter: LEOFilterCustomControl<MyCustomFilterProps> =
		{
			title: 'My Custom Filter',
			uiControl: 'custom',
			// Pass in the custom component
			component: MyCustomFilterComponent,
			// Pass any additional props to the custom component here
			value: myValue,
			setValue: setMyValue,
		};

	return (
		<>
			<LEOFilters
				filters={[myCustomFilter]}
				{...args}
			/>
			<hr />
			<p>
				Value: <code>{myValue}</code>
			</p>
		</>
	);
};

CustomFilters.argTypes = {
	filters: {
		table: {
			disable: true,
		},
	},
};

CustomFilters.parameters = {
	controls: { hideNoControlsWarning: true },
	docs: {
		source: {
			type: 'code',
		},
	},
};
