import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import NavLogo, { type NavLogoProps } from './NavLogo';

export default {
	title: 'Components/UI/Elements/NavLogo',
	component: NavLogo,
} as ComponentMeta<typeof NavLogo>;

const Template: ComponentStory<typeof NavLogo> = (args: NavLogoProps) => {
	return <NavLogo {...args} />;
};

export const Standard = Template.bind({});
Standard.args = {};