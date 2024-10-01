import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import LEOFilters, { type LEOFiltersProps } from './LEOFilters';

export default {
	title: 'UI Controls/LEO/Filters',
	component: LEOFilters,
} as Meta<typeof LEOFilters>;

const Template: StoryFn<typeof LEOFilters> = (
	args: LEOFiltersProps,
) => {
	return <LEOFilters {...args} />;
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
			onChange: () => {},
		},
		{
			uiControl: 'text',
			title: 'Text',
			placeholder: 'Text...',
			label: 'Text',
			labelHidden: true,
			name: 'text',
			value: '',
			onChange: () => {},
		},
		{
			uiControl: 'textarea',
			title: 'Textarea',
			placeholder: 'Textarea...',
			label: 'Textarea',
			labelHidden: true,
			name: 'textarea',
			value: '',
			onChange: () => {},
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
			onChange: () => {},
		},
		{
			uiControl: 'toggle',
			title: 'Toggle',
			label: 'Toggle',
			name: 'toggle',
			value: false,
			onChange: () => {},
		},
		{
			uiControl: 'slider',
			title: 'Slider',
			label: 'Slider',
			startName: 'start',
			endName: 'end',
			value: {
				startingValue: 0,
				endingValue: 100,
			},
			onChange: () => {},
		},
	],
};
