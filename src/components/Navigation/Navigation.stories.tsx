import React from 'react';
import { ComponentMeta, ComponentStory } from '@storybook/react';
import Navigation, {
	NavigationProps,
	NavigationVariants,
} from './Navigation';
import Button from '../Button';

export default {
	title: 'Components/UI/Patterns/Navigation',
	component: Navigation,
} as ComponentMeta<typeof Navigation>;

const Template: ComponentStory<typeof Navigation> = (
	args: NavigationProps,
) => {
	return <Navigation {...args} />;
};

const TemplateWithChildren: ComponentStory<typeof Navigation> = ({
	children,
	...args
}: NavigationProps) => {
	return <Navigation {...args}>{children}</Navigation>;
};

export const DropDown = Template.bind({});
DropDown.args = {
	type: NavigationVariants.dropDownNav,
	showSecondaryNav: false,
};

export const ThreeColumn = Template.bind({});
ThreeColumn.args = {
	type: NavigationVariants.threeColumn,
	showSecondaryNav: true,
};

export const Simple = Template.bind({});
Simple.args = {
	type: NavigationVariants.simple,
	showSecondaryNav: true,
};

export const Combo = Template.bind({});
Combo.args = {
	type: NavigationVariants.combo,
	showSecondaryNav: true,
};

export const SecondaryNav = Template.bind({});
SecondaryNav.args = {
	type: NavigationVariants.dropDownNav,
	showSecondaryNav: true,
};

export const WithLogo = Template.bind({});
WithLogo.args = {
	type: NavigationVariants.dropDownNav,
	showSecondaryNav: true,
	logo: {
		defaultSource: {
			imageUrl:
				'https://res.cloudinary.com/simpleview/image/upload/v1479294427/crm/tasmaniaau/simpleview0-4029f1a85056a36_4029f38c-5056-a36a-0cf6231230353b32.png',
		},
	},
};

export const WithChildren = TemplateWithChildren.bind({});
WithChildren.args = {
	type: NavigationVariants.dropDownNav,
	showSecondaryNav: true,
	logo: {
		defaultSource: {
			imageUrl:
				'https://res.cloudinary.com/simpleview/image/upload/v1479294427/crm/tasmaniaau/simpleview0-4029f1a85056a36_4029f38c-5056-a36a-0cf6231230353b32.png',
		},
	},
	children: <Button size='small'>Click me</Button>,
};
