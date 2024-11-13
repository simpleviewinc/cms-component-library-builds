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
	{ hasTripBuilder: true, ...testData.blog },
];

const link: LinkProps = {
	to: {
		url: 'https://www.simpleviewinc.com',
		target: '_blank',
	},
};

export default {
	title: 'Widgets/Rows',
	component: Rows,
} as Meta<typeof Rows>;

// Card
const Template: StoryFn<typeof Rows> = ({
	rowTitle,
	dataArray,
	...args
}: RowsProps) => {
	return (
		<>
			{dataArray.map((_, i) => (
				<div
					// eslint-disable-next-line react/no-array-index-key
					key={i}
					style={{
						marginBlockStart: '1rem',
						marginBlockEnd: '5rem',
					}}
				>
					<Rows
						{...args}
						rowTitle={`${rowTitle} (${
							dataArray.length - i
						} Slide${
							dataArray.length - i === 1 ? '' : 's'
						}${i === 0 ? ', Truncated' : ''})`}
						dataArray={dataArray.slice(
							0,
							dataArray.length - i,
						)}
					/>
				</div>
			))}
		</>
	);
};

export const CardRow = Template.bind({});
CardRow.args = {
	dataArray: data.slice(0, 6),
	listingsCategoryMap: testData.listingsCategoryMap,
	componentType: 'card',
	rowTitle: 'Card',
	rowLink: link,
};
CardRow.parameters = {
	layout: 'fullscreen',
};

export const CoverRow = Template.bind({});
CoverRow.args = {
	dataArray: data.slice(0, 5),
	listingsCategoryMap: testData.listingsCategoryMap,
	heading: 4,
	componentType: 'cover',
	rowTitle: 'Cover',
	rowLink: link,
};
CoverRow.parameters = {
	layout: 'fullscreen',
};

export const TidbitRow = Template.bind({});
TidbitRow.args = {
	dataArray: data.slice(0, 5),
	listingsCategoryMap: testData.listingsCategoryMap,
	heading: 4,
	componentType: 'tidbit',
	rowTitle: 'Tidbit',
	rowLink: link,
};
TidbitRow.parameters = {
	layout: 'fullscreen',
};

export const TileRow = Template.bind({});
TileRow.args = {
	dataArray: data,
	heading: 6,
	componentType: 'tile',
	rowTitle: 'Tile',
	rowLink: link,
};
TileRow.parameters = {
	layout: 'fullscreen',
};

export const IconTileRow = Template.bind({});
IconTileRow.args = {
	dataArray: data,
	listingsCategoryMap: testData.listingsCategoryMap,
	componentType: 'iconTile',
	rowTitle: 'Icon Tile',
	rowLink: link,
};
IconTileRow.parameters = {
	layout: 'fullscreen',
};

export const PostcardRow = Template.bind({});
PostcardRow.args = {
	dataArray: data.slice(0, 4),
	listingsCategoryMap: testData.listingsCategoryMap,
	componentType: 'postcard',
	rowTitle: 'Postcard',
	rowLink: link,
};
PostcardRow.parameters = {
	layout: 'fullscreen',
};

export const ImageTidbitRow = Template.bind({});
ImageTidbitRow.args = {
	dataArray: data.slice(0, 4),
	listingsCategoryMap: testData.listingsCategoryMap,
	componentType: 'imageTidbit',
	rowTitle: 'Image Tidbit',
	rowLink: link,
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
	rowTitle: 'Icon Tidbit',
	rowLink: link,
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
	rowTitle: 'Date Tidbit',
	rowLink: link,
};
DateTidbitRow.parameters = {
	layout: 'fullscreen',
};
