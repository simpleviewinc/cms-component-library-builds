import { Meta, StoryFn } from '@storybook/react-webpack5';
import React from 'react';
import SkipLink from './SkipLink';

export default {
	title: 'UI Controls/Skip Link',
	component: SkipLink,
} as Meta<typeof SkipLink>;

const Template: StoryFn<typeof SkipLink> = (args) => {
	return <SkipLink {...args} />;
};

export const Standard = Template.bind({});
Standard.args = {
	anchor: '#',
	text: 'Hit TAB from Canvas to focus/see link',
};
