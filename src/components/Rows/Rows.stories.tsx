import React from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import { faHome, faCat, faPaw } from '@fortawesome/pro-solid-svg-icons';
import Rows, { type RowsProps } from './Rows';
import * as testData from '../../utils/test-data';
import { LinkProps } from '../Link';
import { DataType } from '../../types/data-types';
import { createArgs as createCardArgs } from '../Card/Card.stories';
import { createArgs as createCoverArgs } from '../Cover/Cover.stories';
import { createArgs as createTidbitArgs } from '../Tidbit/Tidbit.stories';
import { createArgs as createPostcardArgs } from '../Postcard/Postcard.stories';
import { createArgs as createImageTidbitArgs } from '../ImageTidbit/ImageTidbit.stories';

const data: DataType[] = [
	testData.slide,
	{ hasTripBuilder: true, ...testData.lodging },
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
	dataArray: data.slice(0, 5).map(createCardArgs),
	componentType: 'card',
	rowTitle: 'Card',
	rowLink: link,
};
CardRow.parameters = {
	layout: 'fullscreen',
};

export const CoverRow = Template.bind({});
CoverRow.args = {
	dataArray: data.slice(0, 5).map(createCoverArgs),
	componentType: 'cover',
	rowTitle: 'Cover',
	rowLink: link,
};
CoverRow.parameters = {
	layout: 'fullscreen',
};

export const TidbitRow = Template.bind({});
TidbitRow.args = {
	dataArray: data.slice(0, 5).map(createTidbitArgs),
	componentType: 'tidbit',
	rowTitle: 'Tidbit',
	rowLink: link,
};
TidbitRow.parameters = {
	layout: 'fullscreen',
};

export const TileRow = Template.bind({});
TileRow.args = {
	dataArray: data.map(({ title, link: tileLink, asset }) => ({
		title,
		link: tileLink,
		background: asset?.thumbnail,
	})),
	componentType: 'tile',
	rowTitle: 'Tile',
	rowLink: link,
};
TileRow.parameters = {
	layout: 'fullscreen',
};

export const IconTileRow = Template.bind({});
IconTileRow.args = {
	dataArray: data.map((item) => ({ ...item, icon: faHome })),
	componentType: 'iconTile',
	rowTitle: 'Icon Tile',
	rowLink: link,
};
IconTileRow.parameters = {
	layout: 'fullscreen',
};

export const PostcardRow = Template.bind({});
PostcardRow.args = {
	dataArray: data.slice(0, 4).map(createPostcardArgs),
	componentType: 'postcard',
	rowTitle: 'Postcard',
	rowLink: link,
};
PostcardRow.parameters = {
	layout: 'fullscreen',
};

export const ImageTidbitRow = Template.bind({});
ImageTidbitRow.args = {
	dataArray: data.slice(0, 4).map(createImageTidbitArgs),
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
		{ ...data[5], icon: 'GB' },
		{ ...data[4], icon: faPaw },
		{ ...data[3], icon: 28 },
		{ ...data[2], icon: faCat },
	],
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
		{ ...data[5], date: data[5].nextDate, category: data[5].cat },
		{ date: '2023-10-31T00:00:00-07:00', ...data[4] },
		{ ...data[3], date: data[3].startDate },
		{ ...data[2], date: data[2].nextDate },
	],
	componentType: 'dateTidbit',
	rowTitle: 'Date Tidbit',
	rowLink: link,
};
DateTidbitRow.parameters = {
	layout: 'fullscreen',
};
