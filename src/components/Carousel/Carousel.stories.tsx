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
				marginBlockStart: '1rem',
				marginBlockEnd: '5rem',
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

export const CardRow = Template.bind({});
CardRow.args = {
	dataArray: data,
	listingsCategoryMap: testData.listingsCategoryMap,
	componentType: 'card',
	carouselTitle: 'Card',
	carouselLink: link,
};
CardRow.parameters = {
	layout: 'fullscreen',
};

export const CoverRow = Template.bind({});
CoverRow.args = {
	dataArray: data,
	listingsCategoryMap: testData.listingsCategoryMap,
	heading: 4,
	componentType: 'cover',
	carouselTitle: 'Cover',
	carouselLink: link,
};
CoverRow.parameters = {
	layout: 'fullscreen',
};

export const TidbitRow = Template.bind({});
TidbitRow.args = {
	dataArray: data,
	listingsCategoryMap: testData.listingsCategoryMap,
	heading: 4,
	componentType: 'tidbit',
	carouselTitle: 'Tidbit',
	carouselLink: link,
};
TidbitRow.parameters = {
	layout: 'fullscreen',
};

export const TileRow = Template.bind({});
TileRow.args = {
	dataArray: data,
	heading: 6,
	componentType: 'tile',
	carouselTitle: 'Tile',
	carouselLink: link,
};
TileRow.parameters = {
	layout: 'fullscreen',
};

export const IconTileRow = Template.bind({});
IconTileRow.args = {
	dataArray: data,
	listingsCategoryMap: testData.listingsCategoryMap,
	componentType: 'iconTile',
	carouselTitle: 'Icon Tile',
	carouselLink: link,
};
IconTileRow.parameters = {
	layout: 'fullscreen',
};

export const PostcardRow = Template.bind({});
PostcardRow.args = {
	dataArray: data,
	listingsCategoryMap: testData.listingsCategoryMap,
	componentType: 'postcard',
	carouselTitle: 'Postcard',
	carouselLink: link,
};
PostcardRow.parameters = {
	layout: 'fullscreen',
};

export const ImageTidbitRow = Template.bind({});
ImageTidbitRow.args = {
	dataArray: data,
	listingsCategoryMap: testData.listingsCategoryMap,
	componentType: 'imageTidbit',
	carouselTitle: 'Image Tidbit',
	carouselLink: link,
};
ImageTidbitRow.parameters = {
	layout: 'fullscreen',
};

export const IconTidbitRow = Template.bind({});
IconTidbitRow.args = {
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
IconTidbitRow.parameters = {
	layout: 'fullscreen',
};

export const DateTidbitRow = Template.bind({});
DateTidbitRow.args = {
	dataArray: [
		data[5],
		{ date: '2023-10-31T00:00:00-07:00', ...data[4] },
		data[3],
		data[2],
	],
	listingsCategoryMap: testData.listingsCategoryMap,
	componentType: 'dateTidbit',
	carouselTitle: 'Date Tidbit',
	carouselLink: link,
};
DateTidbitRow.parameters = {
	layout: 'fullscreen',
};
