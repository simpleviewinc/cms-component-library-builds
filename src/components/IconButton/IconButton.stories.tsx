import { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import IconButton, { IconButtonProps } from './IconButton';
import { LinkButtonSizes } from '../Button';

function markup(
	args: IconButtonProps,
	size: keyof typeof LinkButtonSizes,
) {
	return (
		<div
			style={{
				display: 'flex',
				flexWrap: 'wrap',
				gap: '20px',
				alignItems: 'center',
			}}
		>
			<IconButton
				{...args}
				iconName='gamepad-modern'
				label='Gamer guuuuuuuuuuurl'
				size={size}
			/>
			<IconButton
				{...args}
				iconName='gamepad-modern'
				label='Gamer guuuuuuuuuuurl'
				variant='secondary'
				size={size}
			/>
			<IconButton
				{...args}
				iconName='gamepad-modern'
				label='Gamer guuuuuuuuuuurl'
				variant='link'
				size={size}
			/>
			<IconButton
				{...args}
				iconName='gamepad-modern'
				label='Gamer guuuuuuuuuuurl'
				variant='inherit'
				size={size}
			/>
		</div>
	);
}

export default {
	title: 'UI Controls/Icon Button',
	component: IconButton,
} as Meta<typeof IconButton>;

const Template: StoryFn<typeof IconButton> = (args) => (
	<IconButton {...args} />
);

export const Standard = Template.bind({});
Standard.args = {
	iconName: 'gamepad-modern',
	label: 'Gamer guuuuuuuuuuurl',
};

export const SmallVariants: StoryFn<typeof IconButton> = (args) => {
	return markup(args, 'small');
};

export const MediumVariants: StoryFn<typeof IconButton> = (args) => {
	return markup(args, 'medium');
};

export const LargeVariants: StoryFn<typeof IconButton> = (args) => {
	return markup(args, 'large');
};
