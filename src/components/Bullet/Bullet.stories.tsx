import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import Bullet from './Bullet';
import { IconProps } from '../Icon';

export default {
	title: 'Widgets/Bullet',
	component: Bullet,
} as Meta<typeof Bullet>;

const Template: StoryFn<typeof Bullet> = (args) => <Bullet {...args} />;

export const TextMarker = Template.bind({});
TextMarker.args = {
	marker: '3',
};

export const IconMarker = Template.bind({});
IconMarker.args = {
	marker: {
		name: 'umbrella-beach',
		appearance: 'solid',
	} as IconProps,
};
