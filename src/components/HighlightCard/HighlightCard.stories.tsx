import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import HighlightCard, {
	type HighlightCardProps,
} from './HighlightCard';
import lodgingCollectionTestData from '../../utils/test-data/collections/LodgingCollectionTestData';
import eventCollectionTestData from '../../utils/test-data/collections/EventCollectionTestData';
import offerCollectionTestData from '../../utils/test-data/collections/OfferCollectionTestData';
import attractionCollectionTestData from '../../utils/test-data/collections/AttractionCollectionTestData';
import blogCollectionTestData from '../../utils/test-data/collections/BlogCollectionTestData';
import bookDirectCollectionTestData from '../../utils/test-data/collections/BookDirectCollectionTestData';
import { mediaGalleryAlbumCollectionTestData } from '../../utils/test-data/collections/MediaGalleryCollectionTestData';
import navCollectionTestData from '../../utils/test-data/collections/NavigationCollectionTestData';
import trailCollectionTestData from '../../utils/test-data/collections/TrailCollectionTestData';

export default {
	title: 'Widgets/Highlight Card',
	component: HighlightCard,
} as Meta<typeof HighlightCard>;

const Template: StoryFn<typeof HighlightCard> = (
	args: HighlightCardProps,
) => {
	return (
		<div
			style={{
				paddingBlockStart: '1rem',
				paddingBlockEnd: '3rem',
			}}
		>
			<HighlightCard {...args} />
		</div>
	);
};

export const Default = Template.bind({});
Default.args = {
	heading: 2,
	slideHeading: 3,
	fullwidth: false,
	headingTitle: 'Four Slides',
	headingButtonText: 'View All',
	headingLink: {
		to: {
			url: 'https://www.simpleviewinc.com',
			target: '_blank',
		},
	},
	headingLinkEndIcon: {
		name: 'chevron-right',
		appearance: 'solid',
		iconSize: 'sm',
	},
	defaultButtonText: 'Read More',
	dataArray: [
		{
			data: attractionCollectionTestData[0],
			buttonText: 'Custom Text',
			heading: 6,
		},
		{
			data: blogCollectionTestData[0],
		},
		{
			data: bookDirectCollectionTestData[0],
		},
		{
			data: eventCollectionTestData[0],
		},
	],
};
Default.parameters = {
	layout: 'fullscreen',
};

export const ThreeSlides = Template.bind({});
ThreeSlides.args = {
	heading: 2,
	slideHeading: 3,
	fullwidth: false,
	headingTitle: 'Three Slides',
	headingButtonText: 'View All',
	headingLink: {
		to: {
			url: 'https://www.simpleviewinc.com',
			target: '_blank',
		},
	},
	headingLinkEndIcon: {
		name: 'chevron-right',
		appearance: 'solid',
		iconSize: 'sm',
	},
	defaultButtonText: 'Read More',
	dataArray: [
		{
			data: lodgingCollectionTestData[0],
		},
		{
			data: mediaGalleryAlbumCollectionTestData[0],
		},
		{
			data: navCollectionTestData[0],
		},
	],
};
ThreeSlides.parameters = {
	layout: 'fullscreen',
};

export const TwoSlides = Template.bind({});
TwoSlides.args = {
	heading: 2,
	slideHeading: 3,
	fullwidth: false,
	headingTitle: 'Two Slides',
	headingButtonText: 'View All',
	headingLink: {
		to: {
			url: 'https://www.simpleviewinc.com',
			target: '_blank',
		},
	},
	headingLinkEndIcon: {
		name: 'chevron-right',
		appearance: 'solid',
		iconSize: 'sm',
	},
	defaultButtonText: 'Read More',
	dataArray: [
		{
			data: offerCollectionTestData[0],
		},
		{
			data: trailCollectionTestData[0],
		},
	],
};
TwoSlides.parameters = {
	layout: 'fullscreen',
};
