import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import Cover, { CoverProps } from './Cover';
import * as testData from '../../utils/test-data';

export default {
	title: 'Components/UI/Patterns/Cover',
	component: Cover,
} as ComponentMeta<typeof Cover>;

const Template: ComponentStory<typeof Cover> = (args: CoverProps) => {
	return (
		<div style={{ maxWidth: '500px' }}>
			<Cover {...args} />
		</div>
	);
};

export const Multi: ComponentStory<typeof Cover> = (
	args: CoverProps,
) => {
	return (
		<div style={{ maxWidth: '500px' }}>
			<Cover
				{...args}
				data={{
					...testData.accommodation,
					hasTripBuilder: true,
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
			/>
			<Cover
				{...args}
				data={{ ...testData.restaurant, hasTripBuilder: true }}
				listingsCategoryMap={testData.listingsCategoryMap}
			/>
			<Cover
				{...args}
				data={{ ...testData.trail, hasTripBuilder: true }}
				listingsCategoryMap={testData.listingsCategoryMap}
			/>
			<Cover
				{...args}
				data={{ ...testData.tour, hasTripBuilder: true }}
				listingsCategoryMap={testData.listingsCategoryMap}
			/>
		</div>
	);
};

export const Accommodation = Template.bind({});
Accommodation.args = {
	data: {
		...testData.accommodation,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
};

export const Restaurant = Template.bind({});
Restaurant.args = {
	data: {
		...testData.restaurant,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
};

export const Event = Template.bind({});
Event.args = {
	data: {
		...testData.event,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
};

export const Tour = Template.bind({});
Tour.args = {
	data: {
		...testData.tour,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
};

export const Trail = Template.bind({});
Trail.args = {
	data: {
		...testData.trail,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
};

export const Attraction = Template.bind({});
Attraction.args = {
	data: {
		...testData.attraction,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
};

export const Blog = Template.bind({});
Blog.args = {
	data: testData.blog,
	listingsCategoryMap: testData.listingsCategoryMap,
};

export const Offer = Template.bind({});
Offer.args = {
	data: {
		...testData.offer,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
};

export const MediaGallery = Template.bind({});
MediaGallery.args = {
	data: testData.mediaGallery,
	listingsCategoryMap: testData.listingsCategoryMap,
};

export const NavItem = Template.bind({});
NavItem.args = {
	data: testData.navItem,
	listingsCategoryMap: testData.listingsCategoryMap,
};

export const Slide = Template.bind({});
Slide.args = {
	data: testData.slide,
	listingsCategoryMap: testData.listingsCategoryMap,
};

export const Video = Template.bind({});
Video.args = {
	data: testData.video,
	listingsCategoryMap: testData.listingsCategoryMap,
};

// export const Multi = Template.bind({});
// Multi.args = {
// 	data: {
// 		...testData.restaurant,
// 		...testData.trail,
// 		...testData.tour,
// 		...testData.accommodation,
// 		hasTripBuilder: true,
// 	},
// 	listingsCategoryMap: testData.listingsCategoryMap,
// };
