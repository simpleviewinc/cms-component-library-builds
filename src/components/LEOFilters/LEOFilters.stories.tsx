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
				},
				{
					label: 'Checkbox 3',
					name: 'checkbox-3',
				},
				{
					label: 'Checkbox 4',
					name: 'checkbox-4',
				},
			],
		},
		{
			uiControl: 'radio',
			title: 'Radio',
			variant: 'lg',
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
				},
				{
					label: 'Radio 3',
					name: 'radio-3',
				},
				{
					label: 'Radio 4',
					name: 'radio-4',
				},
			],
		},
		{
			uiControl: 'daterange',
			title: 'Date Range',
			size: 'sm',
			value: {
				startDate: '2024-01-04T00:00:00-07:00',
				endDate: '2024-01-10T00:00:00-07:00',
			},
		},
	],
};
