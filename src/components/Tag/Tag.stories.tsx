import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';

import Tag from './Tag';

export default {
	title: 'Components/Atoms/Tag',
	component: Tag,
} as ComponentMeta<typeof Tag>;

const Template: ComponentStory<typeof Tag> = (args) => {
	return <Tag {...args} />;
};

export const Standard = Template.bind({});
Standard.args = {
	title: 'Tag w/o link',
};

export const WithLink = Template.bind({});
WithLink.args = {
	title: 'Tag w/ link',
	link: {
		url: '/',
	},
};
