import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import Footer, { type FooterProps } from './Footer';
import DemoSvgWhite from '../NavLogo/DemoSvgWhite';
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
		<div style={{ height: '100svh', display: 'flex', flexDirection: 'column', justifyContent: 'end' }}>
			<Footer {...args} />
		</div>
	);
};

export const Default = Template.bind({});
Default.args = {
	logo: {
		asset: <DemoSvgWhite />,
	},
	address: {
		line1: '8950 N Oracle Road.,',
		line2: 'Oro Valley, Arizona 85704',
	},
	contactInfo: [{ title: '(520) 575-1151', link: 'tel:5205751151' }],
	links: [
		{
			link: {
				url: '/',
			},
			title: 'Shortcut 1',
		},
		{
			link: {
				url: '/',
			},
			title: 'Shortcut 2',
		},
		{
			link: {
				url: '/',
			},
			title: 'Shortcut 3',
		},
		{
			link: {
				url: '/',
			},
			title: 'Shortcut 4',
		},
		{
			link: {
				url: '/',
			},
			title: 'Shortcut 5',
		},
	],
	socialMedia,
	madeBy: {
		logo: {
			asset: <MadeBySVWhiteSVG />,
			link: {
				url: '/',
				target: '_blank',
			},
		},
	},
	copyrightText: '© 2024 Simpleview. All Rights Reserved',
};
