import { Meta, StoryFn } from '@storybook/react-webpack5';
import { faGamepadModern } from '@fortawesome/pro-solid-svg-icons';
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
				def={faGamepadModern}
				label='Gamer guuuuuuuuuuurl'
				size={size}
			/>
			<IconButton
				{...args}
				def={faGamepadModern}
				label='Gamer guuuuuuuuuuurl'
				variant='secondary'
				size={size}
			/>
			<IconButton
				{...args}
				def={faGamepadModern}
				label='Gamer guuuuuuuuuuurl'
				variant='link'
				size={size}
			/>
			<IconButton
				{...args}
				def={faGamepadModern}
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
	def: faGamepadModern,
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
