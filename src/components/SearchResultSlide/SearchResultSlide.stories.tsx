import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import SearchResultSlide, {
	type SearchResultSlideProps,
} from './SearchResultSlide';
import { ImageType } from '../Image';

const image: ImageType = {
	id: 'image-id',
	sources: [
		{
			imageUrl:
				'https://picsum.photos/seed/search-result-slide/225/150',
			width: 225,
			height: 150,
			imageFormat: 'jpg',
			minScreenWidth: '1000px',
		},
		{
			imageUrl:
				'https://picsum.photos/seed/search-result-slide/920/400',
			width: 920,
			height: 400,
			imageFormat: 'jpg',
			minScreenWidth: '600px',
		},
		{
			imageUrl:
				'https://picsum.photos/seed/search-result-slide/520/356',
			width: 520,
			height: 356,
			imageFormat: 'jpg',
			minScreenWidth: '375px',
		},
	],
	defaultSource: {
		imageUrl:
			'https://picsum.photos/seed/search-result-slide/328/224',
		width: 328,
		height: 224,
	},
	credit: 'Some credit',
	altText: 'This is alt text',
};

export default {
	title: 'System Assets/Search Result Slide',
	component: SearchResultSlide,
} as Meta<typeof SearchResultSlide>;

const Template: StoryFn<typeof SearchResultSlide> = (
	args: SearchResultSlideProps,
) => {
	return (
		<div style={{ paddingBlock: '2rem' }}>
			<SearchResultSlide {...args} />
		</div>
	);
};

export const Default = Template.bind({});
Default.args = {
	image,
	title: 'Search Result Title',
	description:
		'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus luctus urna sed urna ultricies ac tempor dui sagittis. In condimentum facilisis porta. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor.',
	pageType: 'Listings',
	link: {
		url: 'https://simpleviewinc.com/listing/search-result-image-tidbit-title/579115/',
	},
  heading: 2,
  fullwidth: false,
};
Default.parameters = {
	layout: 'fullscreen',
};
