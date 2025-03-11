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
	socialMedia,
} from '../../../../utils/test-data';
import { listingsCategoryMapping } from '../../../../utils/test-data/LEO/ListingTestData';
import { lodgingDetailTestData } from '../../../../utils/test-data/LEO/detail/ListingDetailTestData';
import Link, { WrapLink } from '../../../Link';
import Icon from '../../../Icon';
import { Text } from '../../../Text';
import Rating from '../../../Rating';
import SocialIcon from '../../../SocialIcon';
import Map, { MapProviders } from '../../../Map';
import { SocialTypes } from '../../../SocialIcon/SocialIcon';

export default {
	title: 'Widgets  / LEO Detail / LEO Detail Layout',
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
		<Text variant='textSm'>{lodgingDetailTestData.region}</Text>
		<Text variant='textSm'>
			{lodgingDetailTestData.primaryCategory?.subcatname}
		</Text>
		{lodgingDetailTestData.weburl && (
			<Link
				style={{ maxWidth: 'fit-content', marginTop: '20px' }}
				to={{ url: lodgingDetailTestData.weburl }}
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
				{lodgingDetailTestData.address}
			</Text>
		</div>
		<div style={{ display: 'flex', gap: '0.5rem' }}>
			<Icon
				name='phone'
				appearance='light'
			/>
			<Text>{lodgingDetailTestData.phone}</Text>
		</div>
		<div style={{ display: 'flex', gap: '0.5rem' }}>
			<Icon
				name='envelope'
				appearance='light'
			/>
			<Text variant='textMd'>{lodgingDetailTestData.email}</Text>
		</div>
		<div
			style={{
				display: 'flex',
				flexDirection: 'column',
				gap: '0.5rem',
			}}
		>
			{lodgingDetailTestData.tripAdvisor?.rating && (
				<Rating
					rating={lodgingDetailTestData.tripAdvisor?.rating}
					tripAdvisorRatingImageUrl={
						lodgingDetailTestData.tripAdvisor.ratingImage
					}
				/>
			)}
			{lodgingDetailTestData.tripAdvisor?.rankText && (
				<Text variant='textMd'>
					{lodgingDetailTestData.tripAdvisor.rankText}
				</Text>
			)}
			{lodgingDetailTestData.tripAdvisor?.reviewLink && (
				<WrapLink
					link={{
						url: lodgingDetailTestData.tripAdvisor
							.reviewLink,
					}}
				>
					<Text
						as='div'
						variant='textMd'
					>
						{lodgingDetailTestData.tripAdvisor.reviewCount}{' '}
						Reviews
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
				lodgingDetailTestData.weburl
					? { url: lodgingDetailTestData.weburl }
					: null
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

const mapContent = (
	<div>
		<Map
			provider={MapProviders.google}
			pois={[]}
			listingsCategoryMap={listingsCategoryMapping}
		/>
	</div>
);

export const Default = Template.bind({});
Default.args = {
	headerChildren: headerChildrenEls,
	sidebarChildren: sidebarChildrenEls,
	sliderMedia: {
		items: mappedSliderItems,
		showDots: false,
		isOpen: true,
	},
	leoType: 'attraction',
	data: lodgingDetailTestData,
	title: lodgingDetailTestData.title,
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
