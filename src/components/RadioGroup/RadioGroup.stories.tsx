import React from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import { faCat } from '@fortawesome/pro-solid-svg-icons';
import RadioButton from '../RadioButton';
import RadioGroup, { RadioGroupProps } from './RadioGroup';
import LEOFilters from '../LEOFilters';

export default {
	title: 'UI Controls/Inputs/Radio Group',
	component: RadioGroup,
} as Meta<typeof RadioGroup>;

const GroupTemplate: StoryFn<typeof RadioGroup> = (
	args: RadioGroupProps,
) => {
	const {
		groupName,
		variant,
		sizeVariant,
		defaultSelectionValue,
		children,
		...rest
	} = args;

	return (
		<RadioGroup
			groupName={groupName}
			variant={variant}
			sizeVariant={sizeVariant}
			defaultSelectionValue={defaultSelectionValue}
			{...rest}
		>
			{children}
		</RadioGroup>
	);
};

export const Standard = GroupTemplate.bind({});
Standard.args = {
	groupName: 'remember-user',
	defaultSelectionValue: 'test2-value',
	variant: 'default',
	sizeVariant: 'lg',
	children: (
		<>
			<RadioButton
				id='test1'
				value='test1-value'
				label='Remember me'
				hint='The value is "test1-value"'
				buttonStartIcon={{ def: faCat }}
			/>
			<RadioButton
				id='test2'
				value='test2-value'
				label='Remember me'
				hint='The value is "test2-value" and is the default value'
			/>
			<RadioButton
				id='test3'
				value='test3-value'
				label='Remember me'
				hint='The value is "test3-value"'
			/>
			<RadioButton
				id='test4'
				value='test4-value'
				label='Remember me'
				hint='The value is "test4-value" is disabled'
				disabled
			/>
			<RadioButton
				id='test5'
				value='test5-value'
				label='Remember me'
				hint='The value is "test5-value"'
			/>
		</>
	),
};

Standard.argTypes = {
	children: {
		type: { name: 'string', required: true },
		control: 'object',
		description:
			'The Storybook example uses a Fragment as a child, but the child does not need to be a single fragment. You can also use the Radio Buttons directly as children.',
	},
};

const FunctionalTemplate: StoryFn<typeof LEOFilters> = (args) => (
	<LEOFilters {...args} />
);

export const LEOFunction = FunctionalTemplate.bind({});
LEOFunction.args = {
	filters: [
		{
			uiControl: 'radio',
			title: 'Radio as standard radio',
			sizeVariant: 'lg',
			variant: 'default',
			groupName: 'radio-group',
			value: [
				{
					label: 'LEO Radio 1',
					name: 'radio-1',
					hint: 'this is a hint',
					value: false,
				},
				{
					label: 'LEO Radio 2',
					name: 'radio-2',
					hint: 'this is another hint',
					value: true,
				},
				{
					label: 'LEO Radio 3',
					name: 'radio-3',
					value: false,
				},
				{
					label: 'LEO Radio 4',
					name: 'radio-4',
					value: false,
				},
			],
		},
		{
			uiControl: 'radio',
			title: 'Radio Buttons as clearable buttons',
			sizeVariant: 'lg',
			variant: 'button',
			groupName: 'radio-group-button',
			clearable: true,
			value: [
				{
					label: 'Today',
					name: 'today',
					value: false,
				},
				{
					label: 'Tomorrow',
					name: 'tomorrow',
					value: false,
				},
				{
					label: 'This Weekend',
					name: 'weekend',
					value: false,
				},
				{
					label: 'This Week',
					name: 'week',
					value: true,
				},
				{
					label: 'This Month',
					name: 'month',
					value: false,
				},
			],
		},
		{
			uiControl: 'radio',
			title: 'Radio Buttons for Search as clearable buttons',
			sizeVariant: 'md',
			variant: 'button',
			groupName: 'radio-group-button-search',
			clearable: true,
			value: [
				{
					label: 'Listings (20)',
					name: 'listing',
					buttonStartIcon: { name: 'list' },
					value: false,
				},
				{
					label: 'Blog (14)',
					name: 'blog',
					buttonStartIcon: { name: 'file-alt' },
					value: false,
				},
				{
					label: 'Articles (10)',
					name: 'articles',
					buttonStartIcon: { name: 'newspaper' },
					value: false,
				},
				{
					label: 'Pages (6)',
					name: 'pages',
					buttonStartIcon: {
						name: 'window',
						appearance: 'regular',
					},
					value: true,
				},
				{
					label: 'Offers (5)',
					name: 'offers',
					buttonStartIcon: {
						name: 'ticket',
						appearance: 'regular',
					},
					value: false,
				},
				{
					label: 'Events (1)',
					name: 'events',
					buttonStartIcon: { name: 'calendar-days' },
					value: false,
				},
				{
					label: 'Other (0)',
					name: 'other',
					buttonStartIcon: { name: 'trash' },
					disabled: true,
					value: false,
				},
			],
		},
	],
};
LEOFunction.parameters = {
	controls: {
		disable: true,
	},
};
