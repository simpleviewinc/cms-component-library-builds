import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';

import Difficulty from './Difficulty';

export default {
	title: 'Components/UI/Elements/Difficulty',
	component: Difficulty,
} as ComponentMeta<typeof Difficulty>;

const Template: ComponentStory<typeof Difficulty> = (args) => {
	return <Difficulty {...args} />;
};

export const Easy = Template.bind({});
Easy.args = {
	level: 'easy',
};

export const Moderate = Template.bind({});
Moderate.args = {
	level: 'moderate',
};

export const Hard = Template.bind({});
Hard.args = {
	level: 'hard',
};
