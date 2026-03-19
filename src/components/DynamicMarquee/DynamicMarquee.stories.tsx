import { Meta, StoryFn } from '@storybook/react-webpack5';
import { faChevronRight } from '@fortawesome/pro-solid-svg-icons';
import React from 'react';
import DynamicMarquee, { DynamicMarqueeProps } from './DynamicMarquee';
import * as testData from '../../utils/test-data';
import { createArgs as createCoverArgs } from '../Cover/Cover.stories';
import { createArgs as createPostcardArgs } from '../Postcard/Postcard.stories';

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
		def: faChevronRight,
		iconSize: 'sm',
	},
	featureSlide: createCoverArgs(testData.slide),
	slides: [
		createPostcardArgs(testData.restaurant),
		createPostcardArgs(testData.attraction),
		createPostcardArgs(testData.offer),
		createPostcardArgs(testData.lodging),
	],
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
		def: faChevronRight,
		iconSize: 'sm',
	},
	featureSlide: createCoverArgs({ ...testData.lodging, recid: 301 }),
	slides: [
		createPostcardArgs({ ...testData.lodging, recid: 302 }),
		createPostcardArgs({ ...testData.lodging, recid: 303 }),
		createPostcardArgs({ ...testData.lodging, recid: 304 }),
	],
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
		def: faChevronRight,
		iconSize: 'sm',
	},
	featureSlide: createCoverArgs({ ...testData.event, recid: 101 }),
	slides: [
		createPostcardArgs({ ...testData.event, recid: 102 }),
		createPostcardArgs({ ...testData.event, recid: 103 }),
		createPostcardArgs({ ...testData.event, recid: 104 }),
	],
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
		def: faChevronRight,
		iconSize: 'sm',
	},
	featureSlide: createCoverArgs({ ...testData.blog, recid: 201 }),
	slides: [
		createPostcardArgs({ ...testData.blog, recid: 202 }),
		createPostcardArgs({ ...testData.blog, recid: 203 }),
		createPostcardArgs({ ...testData.blog, recid: 204 }),
	],
};

Blog.parameters = {
	layout: 'fullscreen',
};
