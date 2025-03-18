import { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import TrailDetail, { TrailDetailProps } from './TrailDetail';
import trailCollectionTestData from '../../utils/test-data/collections/TrailCollectionTestData';
import {
	mediaGallery,
	accommodation,
	restaurant,
	attraction,
	video,
	slide,
	tour,
	mediaGalleryTall,
} from '../../utils/test-data';

export default {
	title: 'Widgets/Trail Detail',
	component: TrailDetail,
	parameters: {
		layout: 'fullscreen',
	},
} as Meta<typeof TrailDetail>;

const sliderItems = [
	slide,
	accommodation,
	restaurant,
	attraction,
	video,
	tour,
	mediaGallery,
	mediaGalleryTall,
];

const mappedSliderItems = sliderItems.map((item) => ({
	_id: item._id,
	source: item.asset.videourl || item.asset.thumbnail,
	type: item.asset.type,
	defaultImage: item.asset.thumbnail,
	caption: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
	credit: item.credit,
}));

const Template: StoryFn<typeof TrailDetail> = (args: TrailDetailProps) => {
	return <TrailDetail {...args} />;
};

export const Trail = Template.bind({});
Trail.args = {
	data: trailCollectionTestData[1],
	sliderMedia: {
		items: mappedSliderItems,
		showDots: false,
		isOpen: true,
	},
	region: 'Oro Valley'
};