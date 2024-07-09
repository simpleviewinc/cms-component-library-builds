import { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import NavLogo, { type NavLogoProps } from './NavLogo';

import DemoSvg from './DemoSvg';

export default {
	title: 'Widgets/Nav Logo',
	component: NavLogo,
} as Meta<typeof NavLogo>;

const Template: StoryFn<typeof NavLogo> = (args: NavLogoProps) => {
	return <NavLogo {...args} />;
};

export const Standard = Template.bind({});
Standard.args = {
	link: { url: '/', target: '_self' },
	asset: {
		id: 'logo',
		defaultSource: {
			imageUrl:
				'https://www.simpleviewinc.com/includes/public/assets/shared/logos/logo-simpleview.svg',
		},
		altText: 'Simpleview Logo',
		loading: 'eager',
		credit: 'Simpleview',
	},
};

export const Svg = Template.bind({});
Svg.args = {
	link: { url: '/', target: '_self' },
	asset: <DemoSvg />,
};
