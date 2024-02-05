import { Meta, StoryFn } from '@storybook/react';
import React from 'react';

import DifficultySticker from './DifficultySticker';

export default {
	title: 'Components/UI/Elements/DifficultySticker',
	component: DifficultySticker,
} as Meta<typeof DifficultySticker>;

const Template: StoryFn<typeof DifficultySticker> = (args) => {
	return <DifficultySticker {...args} />;
};

export const Standard = Template.bind({});
Standard.args = {
	level: 'easy',
};
