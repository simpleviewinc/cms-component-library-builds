import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import ButtonGroup, { type ButtonGroupProps } from './ButtonGroup';
import Button from '../Button';

export default {
	title: 'UI Controls/Button Group',
	component: ButtonGroup,
} as Meta<typeof ButtonGroup>;

const Template: StoryFn<typeof ButtonGroup> = (
	args: ButtonGroupProps,
) => {
	return (
		<ButtonGroup {...args}>
			<Button
				buttonType='button'
				endIcon={{
					appearance: 'regular',
					name: 'angle-right',
				}}
				label='This is a label'
				size='medium'
				startIcon={{
					appearance: 'solid',
					name: 'dinosaur',
				}}
				variant='primary'
			>
				Button 1
			</Button>
			<Button
				buttonType='button'
				endIcon={{
					appearance: 'regular',
					name: 'angle-right',
				}}
				label='This is a label'
				size='medium'
				startIcon={{
					appearance: 'solid',
					name: 'dinosaur',
				}}
				variant='primary'
			>
				Button 2
			</Button>
		</ButtonGroup>
	);
};

export const Default = Template.bind({});
Default.args = {
	'aria-label': 'Button Group Label',
};
