import { Meta, StoryFn } from '@storybook/react-webpack5';
import React from 'react';
import { faChevronRight } from '@fortawesome/pro-solid-svg-icons';
import DynamicMosaic, { DynamicMosaicProps } from './DynamicMosaic';
import { createArgs as createCoverArgs } from '../Cover/Cover.stories';
import * as testData from '../../utils/test-data';

export default {
	title: 'Widgets/Dynamic Mosaic',
	component: DynamicMosaic,
} as Meta<typeof DynamicMosaic>;

const Template: StoryFn<typeof DynamicMosaic> = (
	args: DynamicMosaicProps,
) => {
	return (
		<div
			style={{
				marginBlock: '2rem',
				containerType: 'inline-size',
			}}
		>
			<DynamicMosaic {...args} />
		</div>
	);
};

export const Default = Template.bind({});
Default.args = {
	headingTitle: 'Dynamic Mosaic',
	headingButtonText: 'View All',
	headingLink: {
		to: {
			url: 'https://www.simpleviewinc.com/contact-us',
			target: '_blank',
		},
	},
	headingLinkEndIcon: {
		def: faChevronRight,
		iconSize: 'sm',
	},
	slides: [
		createCoverArgs(testData.slide),
		createCoverArgs(testData.mediaGallery),
		createCoverArgs(testData.slide),
		createCoverArgs(testData.slide),
		createCoverArgs(testData.slide),
		createCoverArgs(testData.slide),
	],
};

Default.parameters = {
	layout: 'fullscreen',
};

export const Lodging = Template.bind({});
Lodging.args = {
	headingTitle: 'Dynamic Mosaic - Lodging',
	headingButtonText: 'View All',
	headingLink: {
		to: {
			url: 'https://www.simpleviewinc.com/contact-us',
			target: '_blank',
		},
	},
	headingLinkEndIcon: {
		def: faChevronRight,
		iconSize: 'sm',
	},
	slides: [
		createCoverArgs({ ...testData.lodging, recid: 301 }),
		createCoverArgs({ ...testData.lodging, recid: 302 }),
		createCoverArgs({ ...testData.lodging, recid: 303 }),
		createCoverArgs({ ...testData.lodging, recid: 304 }),
	],
};

Lodging.parameters = {
	layout: 'fullscreen',
};

export const Events = Template.bind({});
Events.args = {
	headingTitle: 'Dynamic Mosaic - Events',
	headingButtonText: 'View All',
	headingLink: {
		to: {
			url: 'https://www.simpleviewinc.com/contact-us',
			target: '_blank',
		},
	},
	headingLinkEndIcon: {
		def: faChevronRight,
		iconSize: 'sm',
	},
	slides: [
		createCoverArgs({ ...testData.event, recid: 101 }),
		createCoverArgs({ ...testData.event, recid: 102 }),
		createCoverArgs({ ...testData.event, recid: 103 }),
		createCoverArgs({ ...testData.event, recid: 104 }),
	],
};

Events.parameters = {
	layout: 'fullscreen',
};

export const Blog = Template.bind({});
Blog.args = {
	headingTitle: 'Dynamic Mosaic - Blog',
	headingButtonText: 'View All',
	headingLink: {
		to: {
			url: 'https://www.simpleviewinc.com/contact-us',
			target: '_blank',
		},
	},
	headingLinkEndIcon: {
		def: faChevronRight,
		iconSize: 'sm',
	},
	slides: [
		createCoverArgs({ ...testData.blog, recid: 201 }),
		createCoverArgs({ ...testData.blog, recid: 202 }),
		createCoverArgs({ ...testData.blog, recid: 203 }),
		createCoverArgs({ ...testData.blog, recid: 204 }),
	],
};

Blog.parameters = {
	layout: 'fullscreen',
};
