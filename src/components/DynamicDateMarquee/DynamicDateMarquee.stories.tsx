import { Meta, StoryFn } from '@storybook/react-webpack5';
import React from 'react';
import { faChevronRight } from '@fortawesome/pro-solid-svg-icons';
import DynamicDateMarquee, {
	DynamicDateMarqueeProps,
} from './DynamicDateMarquee';
import { createArgs as createCoverArgs } from '../Cover/Cover.stories';
import * as testData from '../../utils/test-data';

export default {
	title: 'Widgets/Dynamic Date Marquee',
	component: DynamicDateMarquee,
} as Meta<typeof DynamicDateMarquee>;

const Template: StoryFn<typeof DynamicDateMarquee> = (
	args: DynamicDateMarqueeProps,
) => {
	return (
		<div
			style={{
				marginBlock: '2rem',
				containerType: 'inline-size',
			}}
		>
			<DynamicDateMarquee {...args} />
		</div>
	);
};

export const Default = Template.bind({});
Default.args = {
	headingTitle: 'Dynamic Date Marquee',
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
	featureSlide: createCoverArgs(testData.event),
	slides: [
		{
			title: testData.event.title,
			link: testData.event.link,
			date: testData.event.nextDate,
			venue: testData.event.venue,
			category: testData.event.cat,
			id: '101',
		},
		{
			title: testData.event.title,
			link: testData.event.link,
			date: testData.event.nextDate,
			venue: testData.event.venue,
			category: testData.event.cat,
			id: '102',
		},
		{
			title: testData.event.title,
			link: testData.event.link,
			date: testData.event.nextDate,
			venue: testData.event.venue,
			category: testData.event.cat,
			id: '103',
		},
		{
			title: testData.event.title,
			link: testData.event.link,
			date: testData.event.nextDate,
			venue: testData.event.venue,
			category: testData.event.cat,
			id: '104',
		},
		{
			title: testData.event.title,
			link: testData.event.link,
			date: testData.event.nextDate,
			venue: testData.event.venue,
			category: testData.event.cat,
			id: '105',
		},
		{
			title: testData.event.title,
			link: testData.event.link,
			date: testData.event.nextDate,
			venue: testData.event.venue,
			category: testData.event.cat,
			id: '106',
		},
	],
};

Default.parameters = {
	layout: 'fullscreen',
};
