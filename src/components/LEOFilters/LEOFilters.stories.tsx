import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import LEOFilters, { type LEOFiltersProps } from './LEOFilters';
import { LEOFilter } from './types';

export default {
	title: 'UI Controls/LEO/Filters',
	component: LEOFilters,
} as Meta<typeof LEOFilters>;

const Template: StoryFn<typeof LEOFilters> = ({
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

			// eslint-disable-next-line no-param-reassign
			filter.onChange = onChange;
		});

		setState(filters);
	}, [filters]);

	return (
		<LEOFilters
			filters={state}
			{...args}
		/>
	);
};

export const Default = Template.bind({});
Default.args = {
	filters: [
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
			value: {
				startingValue: 0,
				endingValue: 100,
			},
		},
		{
			uiControl: 'checkbox',
			title: 'Checkbox',
			variant: 'sm',
			value: [
				{
					label: 'Checkbox 1',
					name: 'checkbox-1',
					value: true,
				},
				{
					label: 'Checkbox 2',
					name: 'checkbox-2',
				},
				{
					label: 'Checkbox 3',
					name: 'checkbox-3',
				},
			],
		},
	],
};
