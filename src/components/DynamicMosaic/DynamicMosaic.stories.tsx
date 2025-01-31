import { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import DynamicMosaic, { DynamicMosaicProps } from './DynamicMosaic';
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
		name: 'chevron-right',
		appearance: 'solid',
		iconSize: 'sm',
	},
	data: [
		testData.slide,
		testData.restaurant,
		testData.attraction,
		testData.offer,
		testData.accommodation,
		testData.blog,
		testData.event,
	],
	listingsCategoryMap: testData.listingsCategoryMap,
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
		name: 'chevron-right',
		appearance: 'solid',
		iconSize: 'sm',
	},
	data: [
		{ ...testData.accommodation, recid: 301 },
		{ ...testData.accommodation, recid: 302 },
		{ ...testData.accommodation, recid: 303 },
		{ ...testData.accommodation, recid: 304 },
	],
	listingsCategoryMap: testData.listingsCategoryMap,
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
		name: 'chevron-right',
		appearance: 'solid',
		iconSize: 'sm',
	},
	data: [
		{ ...testData.event, recid: 101 },
		{ ...testData.event, recid: 102 },
		{ ...testData.event, recid: 103 },
		{ ...testData.event, recid: 104 },
	],
	listingsCategoryMap: testData.listingsCategoryMap,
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
		name: 'chevron-right',
		appearance: 'solid',
		iconSize: 'sm',
	},
	data: [
		{ ...testData.blog, recid: 201 },
		{ ...testData.blog, recid: 202 },
		{ ...testData.blog, recid: 203 },
		{ ...testData.blog, recid: 204 },
	],
	listingsCategoryMap: testData.listingsCategoryMap,
};

Blog.parameters = {
	layout: 'fullscreen',
};
