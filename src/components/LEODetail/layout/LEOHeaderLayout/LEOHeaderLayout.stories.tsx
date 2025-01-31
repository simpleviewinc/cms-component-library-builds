import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import LEOHeaderLayout, {
	type LEOHeaderLayoutProps,
} from './LEOHeaderLayout';
import { Text } from '../../../Text';
import {
	mediaGallery,
	accommodation,
	restaurant,
	attraction,
	video,
	slide,
	tour,
	mediaGalleryTall,
} from '../../../../utils/test-data';
import listingData from '../../../../utils/test-data/LEO/ListingTestData';
import { GenerateSourcesProps } from '../../../../hooks';
import Link from '../../../Link';

export default {
	title: 'Widgets / LEO Header Layout',
	component: LEOHeaderLayout,
} as Meta<typeof LEOHeaderLayout>;

const Template: StoryFn<typeof LEOHeaderLayout> = (
	args: LEOHeaderLayoutProps,
) => {
	return <LEOHeaderLayout {...args} />;
};

const childrenEls = (
	<div
		style={{
			display: 'flex',
			flexDirection: 'column',
			gap: '0.25rem',
		}}
	>
		<Text variant='textSm'>{listingData[0].region}</Text>
		<Text variant='textSm'>
			{listingData[0].primary_category?.subcatname}
		</Text>
		{listingData[0].weburl && (
			<Link
				style={{ maxWidth: 'fit-content', marginTop: '20px' }}
				to={{ url: listingData[0].weburl }}
				variant='primary'
			>
				Visit Website
			</Link>
		)}
	</div>
);

export const Default = Template.bind({});
const sliderItems = [
	slide,
	accommodation,
	restaurant,
	attraction,
	video,
	tour,
	mediaGallery,
	mediaGalleryTall,
];

const mappedSliderItems = sliderItems.map((item) => ({
	_id: item._id,
	source: item.asset.videourl || item.asset.thumbnail,
	type: item.asset.type,
	defaultImage: item.asset.thumbnail,
	caption: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
	credit: item.credit,
}));

const assetFormat: Omit<GenerateSourcesProps, 'asset'> = {
	defaultSize: {
		width: 600,
		aspect: 390 / 260,
	},
	sizes: [
		{
			minScreenWidth: '1024px',
			width: 2160,
			aspect: 332 / 230,
		},
		{
			minScreenWidth: '768px',
			width: 1024,
			aspect: 662 / 441,
		},
	],
	defaultFormat: 'jpg',
	formats: ['avif', 'webp', 'jpg'],
	gravity: { x: 1100, y: 600 },
};

Default.args = {
	children: childrenEls,
	sliderMedia: {
		items: mappedSliderItems,
		showDots: false,
		isOpen: true,
	},
	favoritesData:
		listingData[0].recid && listingData[0].categories?.[0].catname
			? {
					id: listingData[0].recid,
					type: listingData[0].categories[0].catname,
			  }
			: undefined,
	title: listingData[0].title,
	asset: listingData[0].media?.[0],
	assetFormat,
};

Default.parameters = {
	layout: 'fullscreen',
};
