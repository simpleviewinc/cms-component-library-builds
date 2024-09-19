import { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import listingData from '../../utils/test-data/LEO/ListingTestData';
import { GenerateSourcesProps } from '../../hooks';
import { LinkAsset, WrapLink } from '../Link';
import ListingMedia, { ListingMediaProps } from './ListingMedia';
import { Text } from '../Text';
import Rating from '../Rating';
import './ListingMediaStoryDemo.css';

const asset = listingData[0].media;

const assetFormat: Omit<GenerateSourcesProps, 'asset'> = {
	defaultSize: {
		width: 768,
		aspect: 332 / 230,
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
			aspect: 332 / 230,
		},
	],
	defaultFormat: 'jpg',
	formats: ['avif', 'webp', 'jpg'],
	gravity: { x: 1100, y: 600 },
};

const link: LinkAsset = {
	url: 'https://simpleviewinc.com',
	target: '_blank',
};

export default {
	title: 'System Assets/LEO/Listing Media',
	component: ListingMedia,
} as Meta<typeof ListingMedia>;

const Template: StoryFn<typeof ListingMedia> = (
	args: ListingMediaProps,
) => {
	return <ListingMedia {...args} />;
};

export const Default = Template.bind({});
Default.args = {
	asset,
	assetFormat,
	link,
	hasTripBuilder: false,
	favBtnPadding: 16,
};

export const WithTripBuilder = Template.bind({});
WithTripBuilder.args = {
	asset,
	assetFormat,
	link,
	hasTripBuilder: true,
	favBtnPadding: 16,
	favoritesData: {
		type: 'listing',
		id: 1,
	},
};

const DemoTemplate: StoryFn<typeof ListingMedia> = (
	args: ListingMediaProps,
) => {
	return (
		<div className='leo-slide-sb'>
			<div className='slide-content-wrapper'>
				<div className='slide-content'>
					<WrapLink
						className='demo-link'
						link={link}
					>
						<Text
							as='h3'
							variant='textLg'
							weight='semibold'
						>
							Title
						</Text>
					</WrapLink>
					<Text
						as='p'
						variant='textMd'
						weight='regular'
					>
						Location
					</Text>
					<Rating
						className='rating'
						rating={4.5}
						ratingType='tripAdvisor'
						ratingLink='http://google.com'
						tripAdvisorRatingImageUrl='https://www.tripadvisor.com/img/cdsi/img2/ratings/traveler/4.5-41254-5.svg'
					/>
				</div>
			</div>
			<ListingMedia
				className='demo-media'
				{...args}
			/>
		</div>
	);
};

export const LEODemo = DemoTemplate.bind({});
LEODemo.args = {
	asset,
	assetFormat,
	link,
	hasTripBuilder: true,
	favBtnPadding: 16,
};
