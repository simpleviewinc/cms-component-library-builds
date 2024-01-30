import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import RadioButton from '../RadioButton';
import RadioGroup, { RadioGroupProps } from './RadioGroup';

export default {
	title: 'System Assets/Inputs/RadioGroup',
	component: RadioGroup,
} as Meta<typeof RadioGroup>;

const GroupTemplate: StoryFn<typeof RadioGroup> = (args: RadioGroupProps) => {
	const { groupName, variant, defaultValue, children } = args;

  return (
		<RadioGroup
			groupName={groupName}
			variant={variant}
			defaultValue={defaultValue}
		>
			{children}
		</RadioGroup>
  );
};

export const Standard = GroupTemplate.bind({});
Standard.args = {
	groupName: 'remember-user',
	defaultValue: 'test2-value',
	variant: 'lg',
	children: (
		<>
			<RadioButton
				id= 'test1'
				value= 'test1-value'
				label= 'Remember me'
				hint= 'The value is "test1-value"'
			/>
			<RadioButton
				id= 'test2'
				value= 'test2-value'
				label= 'Remember me'
				hint= 'The value is "test2-value" and is the default value'
			/>
			<RadioButton
				id= 'test3'
				value= 'test3-value'
				label= 'Remember me'
				hint= 'The value is "test3-value"'
			/>
			<RadioButton
				id= 'test4'
				value= 'test4-value'
				label= 'Remember me'
				hint= 'The value is "test4-value" is disabled'
				disabled
			/>
			<RadioButton
				id= 'test5'
				value= 'test5-value'
				label= 'Remember me'
				hint= 'The value is "test5-value"'
			/>
		</>
	)
};

Standard.argTypes = {
	children: {
		type: { name: 'string', required: true },
		control: 'object',
		description: 'The Storybook example uses a Fragment as a child, but the child does not need to be a single fragment. You can also use the Radio Buttons directly as children.'
	}
};