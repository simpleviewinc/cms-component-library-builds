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
		<section
			style={{
				display: 'flex',
				flexDirection: 'column',
				gap: '2rem',
			}}
		>
			<div>
				<ButtonGroup {...args}>
					<Button
						buttonType='button'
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
			</div>
			<div>
				<ButtonGroup {...args}>
					<Button
						buttonType='button'
						label='This is a label'
						size='large'
						startIcon={{
							appearance: 'solid',
							name: 'dinosaur',
						}}
						variant='primary'
					>
						Label
					</Button>
					<Button
						buttonType='button'
						label='This is a label'
						size='large'
						startIcon={{
							appearance: 'solid',
							name: 'dinosaur',
						}}
						variant='primary'
					>
						Aria Label
					</Button>
					<Button
						disabled
						buttonType='button'
						label='This is a label'
						size='large'
						startIcon={{
							appearance: 'solid',
							name: 'dinosaur',
						}}
						variant='primary'
					>
						Disabled
					</Button>
				</ButtonGroup>
			</div>
		</section>
	);
};

export const Default = Template.bind({});
Default.args = {
	'aria-label': 'Button Group Label',
};
