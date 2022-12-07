import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';

import { Typography } from '../components/Typography';

export default {
	title: 'Typography',
	component: Typography,
} as ComponentMeta<typeof Typography>;

const Template: ComponentStory<typeof Typography> = (args) => {
	const { children } = args;
	return <Typography {...args}>{children}</Typography>;
};

export const Header1 = Template.bind({});
Header1.args = {
	align: 'center',
	tag: 'h1',
	children: 'This is an h1 header',
	classes: ['demo-class', 'example-class'],
};

export const Header2 = Template.bind({});
Header2.args = {
	align: 'left',
	tag: 'h2',
	children: 'This is an h2 header',
};

export const Body1 = Template.bind({});
Body1.args = {
	align: 'left',
	tag: 'p',
	children:
		'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.',
};

export const Body2 = Template.bind({});
Body2.args = {
	align: 'left',
	marginBottom: 30,
	children:
		'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.',
};
