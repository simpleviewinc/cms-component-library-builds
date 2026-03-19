import React from 'react';
import { faUmbrellaBeach } from '@fortawesome/pro-solid-svg-icons';
import { Meta, StoryFn } from '@storybook/react-webpack5';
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
		def: faUmbrellaBeach,
	} as IconProps,
};
