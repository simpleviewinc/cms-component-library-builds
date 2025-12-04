import { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import { faChevronRight } from '@fortawesome/pro-solid-svg-icons';
import DynamicDateMarquee, {
	DynamicDateMarqueeProps,
} from './DynamicDateMarquee';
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
	data: [
		testData.event,
		{ ...testData.event, recid: 101 },
		{ ...testData.event, recid: 102 },
		{ ...testData.event, recid: 103 },
		{ ...testData.event, recid: 104 },
		{ ...testData.event, recid: 105 },
		{ ...testData.slide, recid: 106 },
	],
	listingsCategoryMap: testData.listingsCategoryMap,
};

Default.parameters = {
	layout: 'fullscreen',
};
