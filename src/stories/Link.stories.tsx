// TODO: CSS Modules are not working in Storybook

import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';

import Link from '../components/Link';

export default {
	title: 'Atoms',
	component: Link,
} as ComponentMeta<typeof Link>;

const Template: ComponentStory<typeof Link> = (args) => {
	const { children } = args;
	return <Link {...args}>{children}</Link>;
};

export const SimpleLink = Template.bind({});
SimpleLink.args = {
	href: '/',
	children: 'This is a link',
};
