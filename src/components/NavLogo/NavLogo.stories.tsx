import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import NavLogo, { type NavLogoProps } from './NavLogo';

import DemoSvg from './DemoSvg';

export default {
	title: 'Components/UI/Elements/NavLogo',
	component: NavLogo,
} as ComponentMeta<typeof NavLogo>;

const Template: ComponentStory<typeof NavLogo> = (
	args: NavLogoProps,
) => {
	return <NavLogo {...args} />;
};

export const Standard = Template.bind({});
Standard.args = {
	link: { url: '/', target: '_self' },
	asset: {
		defaultSource: {
			imageUrl:
				'https://www.simpleviewinc.com/includes/public/assets/shared/logos/logo-simpleview.svg',
		},
		altText: 'Simpleview Logo',
		loading: 'eager',
	},
};

export const Svg = Template.bind({});
Svg.args = {
	link: { url: '/', target: '_self' },
	asset: <DemoSvg />,
};
