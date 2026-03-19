import React from 'react';
import { faHome, faCat, faPaw } from '@fortawesome/pro-solid-svg-icons';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import ColumnList, { type ColumnListProps } from './ColumnList';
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
	title: 'Widgets/Column List',
	component: ColumnList,
	parameters: {
		layout: 'fullscreen',
	},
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
	dataArray: data.slice(0, 5).map(createCardArgs),
	componentType: 'card',
	columnListTitle: 'Card',
	columnListLink: link,
};

export const CoverColumnList = Template.bind({});
CoverColumnList.args = {
	dataArray: data.map(createCoverArgs),
	columnListHeading: 4,
	componentType: 'cover',
	columnListTitle: 'Cover',
	columnListLink: link,
};

export const TidbitColumnList = Template.bind({});
TidbitColumnList.args = {
	dataArray: data.map(createTidbitArgs),
	componentType: 'tidbit',
	columnListHeading: 4,
	columnListTitle: 'Tidbit',
	columnListLink: link,
};

export const TileColumnList = Template.bind({});
TileColumnList.args = {
	dataArray: data.map(({ title, link: tileLink, asset }) => ({
		title,
		link: tileLink,
		background: asset?.thumbnail,
	})),
	columnListHeading: 6,
	componentType: 'tile',
	columnListTitle: 'Tile',
	columnListLink: link,
};

export const IconTileColumnList = Template.bind({});
IconTileColumnList.args = {
	dataArray: data.map((item) => ({ ...item, icon: faHome })),
	componentType: 'iconTile',
	columnListTitle: 'Icon Tile',
	columnListLink: link,
};

export const PostcardColumnList = Template.bind({});
PostcardColumnList.args = {
	dataArray: data.map(createPostcardArgs),
	componentType: 'postcard',
	columnListTitle: 'Postcard',
	columnListLink: link,
};

export const ImageTidbitColumnList = Template.bind({});
ImageTidbitColumnList.args = {
	dataArray: data.map(createImageTidbitArgs),
	componentType: 'imageTidbit',
	columnListTitle: 'Image Tidbit',
	columnListLink: link,
};

export const IconTidbitColumnList = Template.bind({});
IconTidbitColumnList.args = {
	dataArray: [
		{ ...data[5], icon: 'GB' },
		{ ...data[4], icon: faPaw },
		{ ...data[3], icon: 28 },
		{ ...data[2], icon: faCat },
	],
	componentType: 'iconTidbit',
	columnListTitle: 'Icon Tidbit',
	columnListLink: link,
};

export const DateTidbitColumnList = Template.bind({});
DateTidbitColumnList.args = {
	dataArray: [
		{ ...data[5], date: data[5].nextDate, category: data[5].cat },
		{ date: '2023-10-31T00:00:00-07:00', ...data[4] },
		{ ...data[3], date: data[3].startDate },
		{ ...data[2], date: data[2].nextDate },
	],
	componentType: 'dateTidbit',
	columnListTitle: 'Date Tidbit',
	columnListLink: link,
};
