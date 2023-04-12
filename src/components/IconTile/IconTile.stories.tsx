import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import IconTile from './IconTile';

export default {
	title: 'Components/Molecules/IconTile',
	component: IconTile,
} as ComponentMeta<typeof IconTile>;

const Template: ComponentStory<typeof IconTile> = (args) => {
	return <IconTile {...args} />;
};

export const Standard = Template.bind({});
Standard.args = {
	iconName: 'wand-magic-sparkles',
	label: 'Magic',
	title: 'Magic Icon Tile',
	link: {
		url: '/',
	},
};
