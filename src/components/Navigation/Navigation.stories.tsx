import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import NavLogo from '../NavLogo';
import Navigation, {
	NavigationProps,
	NavigationVariants,
} from './Navigation';
import Button from '../Button';

export default {
	title: 'Widgets/Navigation',
	component: Navigation,
} as Meta<typeof Navigation>;

const Template: StoryFn<typeof Navigation> = (
	args: NavigationProps,
) => {
	return <Navigation {...args} />;
};

const TemplateWithChildren: StoryFn<typeof Navigation> = ({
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

const Logo = () => {
	return (
		<NavLogo
			asset={{
				id: 'logo',
				defaultSource: {
					imageUrl:
						'https://www.simpleviewinc.com/includes/public/assets/shared/logos/logo-simpleview.svg',
				},
				altText: 'Simpleview Logo',
				loading: 'eager',
			}}
		/>
	);
};

export const WithLogo = Template.bind({});
WithLogo.args = {
	type: NavigationVariants.dropDownNav,
	showSecondaryNav: true,
	logo: <Logo />,
};

export const WithChildren = TemplateWithChildren.bind({});
WithChildren.args = {
	type: NavigationVariants.dropDownNav,
	showSecondaryNav: true,
	logo: <Logo />,
	children: <Button size='small'>Click me</Button>,
};
