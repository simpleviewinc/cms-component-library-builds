import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import LEODetailLayout, {
	type LEODetailLayoutProps,
} from './LEODetailLayout';

import {
	mediaGallery,
	accommodation,
	restaurant,
	attraction,
	video,
	slide,
	tour,
	mediaGalleryTall,
	socialMedia
} from '../../../../utils/test-data';
import listingData, { listingsCategoryMapping } from '../../../../utils/test-data/LEO/ListingTestData';
import { GenerateSourcesProps } from '../../../../hooks';
import Link, { WrapLink } from '../../../Link';
import Icon from '../../../Icon';
import { Text } from '../../../Text';
import Rating from '../../../Rating';
import SocialIcon from '../../../SocialIcon';
import Map, { MapProviders } from '../../../Map';
import { SocialTypes } from '../../../SocialIcon/SocialIcon';

export default {
	title: 'Widgets / LEO Detail Layout',
	component: LEODetailLayout,
} as Meta<typeof LEODetailLayout>;

const Template: StoryFn<typeof LEODetailLayout> = (
	args: LEODetailLayoutProps,
) => {
	return <LEODetailLayout {...args} />;
};

const headerChildrenEls = (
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

const sidebarChildrenEls = (
	<div
		style={{
			display: 'flex',
			flexDirection: 'column',
			gap: '0.5rem',
		}}
	>
		<div style={{ display: 'flex', gap: '0.5rem' }}>
			<Icon
				name='location-dot'
				appearance='light'
			/>
			<Text variant='textMd'>
				{listingData[0].address1} {listingData[0].address2}
			</Text>
		</div>
		<div style={{ display: 'flex', gap: '0.5rem' }}>
			<Icon
				name='phone'
				appearance='light'
			/>
			<Text>{listingData[0].phone}</Text>
		</div>
		<div style={{ display: 'flex', gap: '0.5rem' }}>
			<Icon
				name='envelope'
				appearance='light'
			/>
			<Text variant='textMd'>{listingData[0].email}</Text>
		</div>
		<div>
			<Text variant='textMd'>
				{listingData[0]?.amenities?.[0]?.value}
			</Text>
		</div>
		<div
			style={{
				display: 'flex',
				flexDirection: 'column',
				gap: '0.5rem',
			}}
		>
			{listingData[0].tripadvisor?.rating && (
				<Rating
					rating={listingData[0].tripadvisor?.rating}
					tripAdvisorRatingImageUrl={
						listingData[0].tripadvisor.ratingimage
					}
				/>
			)}
			{listingData[0].tripadvisor?.rankstring && (
				<Text variant='textMd'>
					{listingData[0].tripadvisor.rankstring}
				</Text>
			)}
			{listingData[0].tripadvisor?.taurl && (
				<WrapLink
					link={{ url: listingData[0].tripadvisor.taurl }}
				>
					<Text
						as='div'
						variant='textMd'
					>
						{listingData[0].tripadvisor.reviews} Reviews
						<Icon
							name='chevron-right'
							appearance='light'
						/>
					</Text>
				</WrapLink>
			)}
		</div>
		<div>
			{socialMedia.map((item) => (
				<SocialIcon
					key={item.id}
					socialName={
						item.social_network as keyof typeof SocialTypes
					}
					sizeVariant='md'
					link={item.link}
				/>
			))}
		</div>
		<WrapLink
			style={{ display: 'flex', gap: '0.5rem' }}
			link={
				listingData[0].url ? { url: listingData[0].url } : null
			}
		>
			<Icon
				name='globe'
				appearance='light'
			/>
			<Text
				as='div'
				variant='textMd'
			>
				Website
			</Text>
			<Icon
				name='chevron-right'
				appearance='light'
			/>
		</WrapLink>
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
const mapContent = (
	<div>
		<Map
			provider={MapProviders.google}
			pois={[]}
			listingsCategoryMap={listingsCategoryMapping}
		/>
	</div>
);

Default.args = {
	headerChildren: headerChildrenEls,
	sidebarChildren: sidebarChildrenEls,
	sliderMedia: {
		items: mappedSliderItems,
		showDots: false,
		isOpen: true,
	},
	leoType: 'attraction',
	data: listingData[0],
	title: listingData[0].title,
	asset: listingData[0].media?.[0],
	assetFormat,
	defaultOpenAccordionTab: '1',
	accordionTabs: [
		{
			id: '1',
			label: 'Overview',
			children: `Galaxies encyclopaedia galactica hundreds of thousands courage of our questions the ash of stellar alchemy finite but unbounded. Dream of the mind's eye the sky calls to us gathered by gravity not a sunrise but a galaxyrise the sky calls to us made in the interiors of collapsing stars. At the edge of forever two ghostly white figures in coveralls and helmets are softly dancing preserve and cherish that pale blue dot the only home we've ever known the only home we've ever known preserve and cherish that pale blue dot and billions upon billions upon billions upon billions upon billions upon billions upon billions.`,
		},
		{
			id: '2',
			label: 'Map',
			children: mapContent,
		},
	],
};

Default.parameters = {
	layout: 'fullscreen',
};
