import { ComponentMeta, ComponentStory } from '@storybook/react';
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
				variant='tertiary'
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
	title: 'Components/UI/Patterns/IconButton',
	component: IconButton,
} as ComponentMeta<typeof IconButton>;

const Template: ComponentStory<typeof IconButton> = (args) => (
	<IconButton {...args} />
);

export const Standard = Template.bind({});
Standard.args = {
	iconName: 'gamepad-modern',
	label: 'Gamer guuuuuuuuuuurl',
};

export const SmallVariants: ComponentStory<typeof IconButton> = (
	args,
) => {
	return markup(args, 'small');
};

export const MediumVariants: ComponentStory<typeof IconButton> = (
	args,
) => {
	return markup(args, 'medium');
};

export const LargeVariants: ComponentStory<typeof IconButton> = (
	args,
) => {
	return markup(args, 'large');
};
