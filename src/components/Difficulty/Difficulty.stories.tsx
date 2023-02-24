import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';

import Difficulty from './Difficulty';

export default {
	title: 'Difficulty',
	component: Difficulty,
} as ComponentMeta<typeof Difficulty>;

const Template: ComponentStory<typeof Difficulty> = (args) => {
	return <Difficulty {...args} />;
};

export const Default = Template.bind({});
Default.args = {
	level: 'easy',
};
