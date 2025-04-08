import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import Footer, { type FooterProps } from './Footer';
import SVSvgWhite from './SVSvgWhite';
import { socialMedia } from '../../utils/test-data';
import MadeBySVWhiteSVG from './MadeBySVWhiteSVG';

export default {
	title: 'Widgets/Footer',
	component: Footer,
	parameters: {
		layout: 'fullscreen',
	},
} as Meta<typeof Footer>;

const Template: StoryFn<typeof Footer> = (
  args: FooterProps,
) => {
  return (
		<Footer {...args} />
  );
};

export const Default = Template.bind({});
Default.args = {
	logo: {
		asset: <SVSvgWhite />,
	},
	address: {
		line1: '8950 N Oracle Road.,',
		line2: 'Oro Valley, Arizona 85704',
	},
	contactInfo: [{ title: '(520) 575-1151', link: 'tel:5205751151' }],
	links: [
		{
			link: {
				url: '/1',
			},
			title: 'Shortcut 1',
		},
		{
			link: {
				url: '/2',
			},
			title: 'Shortcut 2',
		},
		{
			link: {
				url: '/3',
			},
			title: 'Shortcut 3',
		},
		{
			link: {
				url: '/4',
			},
			title: 'Shortcut 4',
		},
		{
			link: {
				url: '/5',
			},
			title: 'Shortcut 5',
		},
	],
	socialMedia,
	madeBy: {
		logo: {
			asset: <MadeBySVWhiteSVG />,
			link: {
				url: 'http://simpleviewinc.com',
				target: '_blank',
			},
		},
	},
	copyrightText: '© 2024 Simpleview. All Rights Reserved',
};
