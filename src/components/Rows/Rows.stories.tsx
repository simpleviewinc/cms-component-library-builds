import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import Rows, { type RowsProps } from './Rows';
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
];

const link: LinkProps = {
	to: {
		url: 'www.simpleviewinc.com',
		target: '_blank',
	},
};

export default {
	title: 'Widgets/Rows',
	component: Rows,
} as Meta<typeof Rows>;

// Card
const Template: StoryFn<typeof Rows> = (args: RowsProps) => {
	return <Rows {...args} />;
};

export const Default = Template.bind({});
Default.args = {
	dataArray: data.slice(0, 5),
	listingsCategoryMap: testData.listingsCategoryMap,
	componentType: 'card',
	rowTitle: 'Card Row Title',
	rowLink: link,
};

// Cover
const TemplateCover: StoryFn<typeof Rows> = (args: RowsProps) => {
	return <Rows {...args} />;
};

export const DefaultCover = TemplateCover.bind({});
DefaultCover.args = {
	dataArray: data.slice(0, 3),
	listingsCategoryMap: testData.listingsCategoryMap,
	heading: 4,
	sizeVariant: 'sm',
	componentType: 'cover',
	rowTitle: 'Cover Row Title',
	rowLink: link,
};

// Tidbit
const TemplateTidbit: StoryFn<typeof Rows> = (args: RowsProps) => {
	return <Rows {...args} />;
};

export const DefaultTidbit = TemplateTidbit.bind({});
DefaultTidbit.args = {
	dataArray: data.slice(0, 4),
	listingsCategoryMap: testData.listingsCategoryMap,
	heading: 4,
	componentType: 'tidbit',
	rowTitle: 'Tidbit Row Title',
	rowLink: link,
};

// Tile
const TemplateTile: StoryFn<typeof Rows> = (args: RowsProps) => {
	return <Rows {...args} />;
};

export const DefaultTile = TemplateTile.bind({});
DefaultTile.args = {
	dataArray: data.slice(0, 5),
	heading: 6,
	componentType: 'tile',
	rowTitle: 'Tile Row Title',
	rowLink: link,
};

// IconTile
const TemplateIconTile: StoryFn<typeof Rows> = (args: RowsProps) => {
	return <Rows {...args} />;
};

export const DefaultIconTile = TemplateIconTile.bind({});
DefaultIconTile.args = {
	dataArray: data,
	listingsCategoryMap: testData.listingsCategoryMap,
	componentType: 'iconTile',
	rowTitle: 'Icon Tile Row Title',
	rowLink: link,
};

// Postcard
const TemplatePostcard: StoryFn<typeof Rows> = (args: RowsProps) => {
	return <Rows {...args} />;
};

export const DefaultPostcard = TemplatePostcard.bind({});
DefaultPostcard.args = {
	dataArray: data.slice(0, 2),
	listingsCategoryMap: testData.listingsCategoryMap,
	componentType: 'postcard',
	rowTitle: 'Postcard Row Title',
	rowLink: link,
};

// ImageTidbit
const TemplateImageTidbit: StoryFn<typeof Rows> = (args: RowsProps) => {
	return <Rows {...args} />;
};

export const DefaultImageTidbit = TemplateImageTidbit.bind({});
DefaultImageTidbit.args = {
	dataArray: data.slice(0, 3),
	listingsCategoryMap: testData.listingsCategoryMap,
	sizeVariant: 'sm',
	componentType: 'imageTidbit',
	rowTitle: 'Image Tidbit Row Title',
	rowLink: link,
};
