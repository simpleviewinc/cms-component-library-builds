import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import ColumnList, { type ColumnListProps } from './ColumnList';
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
	title: 'Widgets/Column List',
	component: ColumnList,
  parameters: {
    layout: 'fullscreen'
  }
} as Meta<typeof ColumnList>;

// Card
const Template: StoryFn<typeof ColumnList> = ({
	columnListTitle,
	dataArray,
	...args
}: ColumnListProps) => {
	return (
		<div
			style={{
				marginBlockStart: '1rem',
				marginBlockEnd: '2rem',
			}}
		>
			<ColumnList
				{...args}
				columnListTitle={columnListTitle}
				dataArray={dataArray}
			/>
		</div>
	);
};

export const CardColumnList = Template.bind({});
CardColumnList.args = {
	dataArray: data,
	listingsCategoryMap: testData.listingsCategoryMap,
	componentType: 'card',
	columnListTitle: 'Card',
	columnListLink: link,
};

export const CoverColumnList = Template.bind({});
CoverColumnList.args = {
	dataArray: data,
	listingsCategoryMap: testData.listingsCategoryMap,
	heading: 4,
	componentType: 'cover',
	columnListTitle: 'Cover',
	columnListLink: link,
};

export const TidbitColumnList = Template.bind({});
TidbitColumnList.args = {
	dataArray: data,
	listingsCategoryMap: testData.listingsCategoryMap,
	heading: 4,
	componentType: 'tidbit',
	columnListTitle: 'Tidbit',
	columnListLink: link,
};

export const TileColumnList = Template.bind({});
TileColumnList.args = {
	dataArray: data,
	heading: 6,
	componentType: 'tile',
	columnListTitle: 'Tile',
	columnListLink: link,
};

export const IconTileColumnList = Template.bind({});
IconTileColumnList.args = {
	dataArray: data,
	listingsCategoryMap: testData.listingsCategoryMap,
	componentType: 'iconTile',
	columnListTitle: 'Icon Tile',
	columnListLink: link,
};

export const PostcardColumnList = Template.bind({});
PostcardColumnList.args = {
	dataArray: data,
	listingsCategoryMap: testData.listingsCategoryMap,
	componentType: 'postcard',
	columnListTitle: 'Postcard',
	columnListLink: link,
};

export const ImageTidbitColumnList = Template.bind({});
ImageTidbitColumnList.args = {
	dataArray: data,
	listingsCategoryMap: testData.listingsCategoryMap,
	componentType: 'imageTidbit',
	columnListTitle: 'Image Tidbit',
	columnListLink: link,
};

export const IconTidbitColumnList = Template.bind({});
IconTidbitColumnList.args = {
	dataArray: [
		{ ...data[5], icon: { name: 'home', appearance: 'solid' } },
		{ ...data[4], icon: { name: 'paw', appearance: 'solid' } },
		{ ...data[3], icon: 18 },
		{ ...data[2], icon: { name: 'cat', appearance: 'solid' } },
	],
	listingsCategoryMap: testData.listingsCategoryMap,
	componentType: 'iconTidbit',
	columnListTitle: 'Icon Tidbit',
	columnListLink: link,
};

export const DateTidbitColumnList = Template.bind({});
DateTidbitColumnList.args = {
	dataArray: [
		data[5],
		{ date: '2023-10-31T00:00:00-07:00', ...data[4] },
		data[3],
		data[2],
	],
	listingsCategoryMap: testData.listingsCategoryMap,
	componentType: 'dateTidbit',
	columnListTitle: 'Date Tidbit',
	columnListLink: link,
};
