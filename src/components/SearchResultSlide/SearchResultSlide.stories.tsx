import React from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import SearchResultSlide, {
	type SearchResultSlideProps,
} from './SearchResultSlide';
import { ImageType } from '../../types/shared';

const image: ImageType = {
	id: 'image-id',
	sources: [
		{
			url: 'https://picsum.photos/seed/search-result-slide/225/150',
			width: 225,
			height: 150,
			type: 'jpg',
			minScreenWidth: '600px',
		},
		{
			url: 'https://picsum.photos/seed/search-result-slide/552/378',
			width: 552,
			height: 378,
			type: 'jpg',
			minScreenWidth: '375px',
		},
	],
	defaultSource: {
		url: 'https://picsum.photos/seed/search-result-slide/328/224',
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

export const Dangerous = Template.bind({});
Dangerous.args = {
	image,
	title: { __html: 'Search <em>Result</em> Title' },
	description: {
		__html: 'Lorem ipsum dolor sit amet, <strong>consectetur adipiscing elit</strong>. Vivamus luctus urna sed urna ultricies ac tempor dui sagittis. In <em>condimentum</em> facilisis porta. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor. Sed nec diam eu diam mattis viverra. Nulla fringilla, orci ac euismod semper, magna diam porttitor.',
	},
	pageType: 'Listings',
	link: {
		url: 'https://simpleviewinc.com/listing/search-result-image-tidbit-title/579115/',
		display: {
			__html: 'https://simpleviewinc.com/listing/<strong>search-result</strong>-image-tidbit-title/579115/',
		},
	},
	heading: 2,
	fullwidth: false,
};
Dangerous.parameters = {
	layout: 'fullscreen',
};
