import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import SkipLink from './SkipLink';

export default {
	title: 'Components/Molecules/SkipLink',
	component: SkipLink,
} as ComponentMeta<typeof SkipLink>;

const Template: ComponentStory<typeof SkipLink> = (args) => {
	return <SkipLink {...args}/>;
};

export const Standard = Template.bind({});
Standard.args = {
	anchor: {
		url: '#'
	},
	text: 'Hit TAB from Canvas to focus/see link'
};