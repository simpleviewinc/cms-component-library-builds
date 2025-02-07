import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import Carousel, { type CarouselProps } from './Carousel';
import * as testData from '../../utils/test-data';
import { LinkProps } from '../Link';
import { DataType } from '../../types/data-types';

const data: DataType[] = [
	testData.slide,
	{ hasTripBuilder: true, ...testData.accommodation },
	{ hasTripBuilder: true, ...testData.restaurant },
	{ hasTripBuilder: true, ...testData.offer },
	{ hasTripBuilder: true, ...testData.attraction },
	{ hasTripBuilder: true, ...testData.event },
	{ hasTripBuilder: true, ...testData.bookDirect },
	{ hasTripBuilder: true, ...testData.blog },
];

const link: LinkProps = {
	to: {
		url: 'https://www.simpleviewinc.com',
		target: '_blank',
	},
};

export default {
	title: 'Widgets/Carousel',
	component: Carousel,
} as Meta<typeof Carousel>;

// Card
const Template: StoryFn<typeof Carousel> = ({
	carouselTitle,
	dataArray,
	...args
}: CarouselProps) => {
	return (
		<div
			style={{
				paddingBlock: '1rem 5rem',
			}}
		>
			<Carousel
				{...args}
				carouselTitle={carouselTitle}
				dataArray={dataArray}
			/>
		</div>
	);
};

export const CardCarousel = Template.bind({});
CardCarousel.args = {
	dataArray: data,
	listingsCategoryMap: testData.listingsCategoryMap,
	componentType: 'card',
	carouselTitle: 'Card',
	carouselLink: link,
};
CardCarousel.parameters = {
	layout: 'fullscreen',
};

export const CoverCarousel = Template.bind({});
CoverCarousel.args = {
	dataArray: data,
	listingsCategoryMap: testData.listingsCategoryMap,
	heading: 4,
	componentType: 'cover',
	carouselTitle: 'Cover',
	carouselLink: link,
};
CoverCarousel.parameters = {
	layout: 'fullscreen',
};

export const TidbitCarousel = Template.bind({});
TidbitCarousel.args = {
	dataArray: data,
	listingsCategoryMap: testData.listingsCategoryMap,
	heading: 4,
	componentType: 'tidbit',
	carouselTitle: 'Tidbit',
	carouselLink: link,
};
TidbitCarousel.parameters = {
	layout: 'fullscreen',
};

export const TileCarousel = Template.bind({});
TileCarousel.args = {
	dataArray: data,
	heading: 6,
	componentType: 'tile',
	carouselTitle: 'Tile',
	carouselLink: link,
};
TileCarousel.parameters = {
	layout: 'fullscreen',
};

export const IconTileCarousel = Template.bind({});
IconTileCarousel.args = {
	dataArray: data,
	listingsCategoryMap: testData.listingsCategoryMap,
	componentType: 'iconTile',
	carouselTitle: 'Icon Tile',
	carouselLink: link,
};
IconTileCarousel.parameters = {
	layout: 'fullscreen',
};

export const PostcardCarousel = Template.bind({});
PostcardCarousel.args = {
	dataArray: data,
	listingsCategoryMap: testData.listingsCategoryMap,
	componentType: 'postcard',
	carouselTitle: 'Postcard',
	carouselLink: link,
};
PostcardCarousel.parameters = {
	layout: 'fullscreen',
};

export const ImageTidbitCarousel = Template.bind({});
ImageTidbitCarousel.args = {
	dataArray: data,
	listingsCategoryMap: testData.listingsCategoryMap,
	componentType: 'imageTidbit',
	carouselTitle: 'Image Tidbit',
	carouselLink: link,
};
ImageTidbitCarousel.parameters = {
	layout: 'fullscreen',
};

export const IconTidbitCarousel = Template.bind({});
IconTidbitCarousel.args = {
	dataArray: [
		{ ...data[5], icon: { name: 'home', appearance: 'solid' } },
		{ ...data[4], icon: { name: 'paw', appearance: 'solid' } },
		{ ...data[3], icon: 18 },
		{ ...data[2], icon: { name: 'cat', appearance: 'solid' } },
	],
	listingsCategoryMap: testData.listingsCategoryMap,
	componentType: 'iconTidbit',
	carouselTitle: 'Icon Tidbit',
	carouselLink: link,
};
IconTidbitCarousel.parameters = {
	layout: 'fullscreen',
};

export const DateTidbitCarousel = Template.bind({});
DateTidbitCarousel.args = {
	dataArray: [
		data[5],
		{ date: '2023-10-31T00:00:00-07:00', ...data[4] },
		data[3],
		{ date: '2025-01-23T00:00:00-17:00', ...data[2] },
	],
	listingsCategoryMap: testData.listingsCategoryMap,
	componentType: 'dateTidbit',
	carouselTitle: 'Date Tidbit',
	carouselLink: link,
};
DateTidbitCarousel.parameters = {
	layout: 'fullscreen',
};

export const SuspenseFallback = Template.bind({});
SuspenseFallback.args = {
	dataArray: data,
	listingsCategoryMap: testData.listingsCategoryMap,
	componentType: 'card',
	carouselTitle: 'Custom Suspense Fallback',
	carouselLink: link,
	fallback: (
		<div
			style={{
				width: '100%',
				height: '358px',
				display: 'flex',
				justifyContent: 'center',
				alignItems: 'center',
				border: '1px solid var(--gray-300)',
				borderRadius: '1rem',
				fontSize: '2rem',
				fontWeight: 'bold',
			}}
		>
			Loading...
		</div>
	),
};
SuspenseFallback.parameters = {
	layout: 'fullscreen',
};
