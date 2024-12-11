import { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import DynamicMarquee, {
	DynamicMarqueeProps,
} from './DynamicMarquee';
import * as testData from '../../utils/test-data';

export default {
	title: 'Widgets/Dynamic Marquee',
	component: DynamicMarquee,
} as Meta<typeof DynamicMarquee>;

const Template: StoryFn<typeof DynamicMarquee> = (
	args: DynamicMarqueeProps,
) => {
	return (
		<div
			style={{
				marginBlock: '2rem',
				containerType: 'inline-size',
			}}
		>
			<DynamicMarquee {...args} />
		</div>
	);
};

export const Default = Template.bind({});
Default.args = {
	headingTitle: 'Dynamic Marquee',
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
	headingTitle: 'Dynamic Marquee - Lodging',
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
	headingTitle: 'Dynamic Marquee - Events',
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
	headingTitle: 'Dynamic Marquee - Blog',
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
