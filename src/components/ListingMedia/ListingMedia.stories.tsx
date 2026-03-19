import { Meta, StoryFn } from '@storybook/react-webpack5';
import React from 'react';
import listingData from '../../utils/test-data/LEO/ListingTestData';
import { LinkAsset, WrapLink } from '../Link';
import ListingMedia, { ListingMediaProps } from './ListingMedia';
import { Text } from '../Text';
import Rating from '../Rating';
import './ListingMediaStoryDemo.css';
import createImageFromLeoMedia from '../../stories/utils/createImageFromLeoMedia';

const assets = listingData[0].media?.map((media) =>
	createImageFromLeoMedia(media),
);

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
	assets,
	link,
	hasTripBuilder: false,
	favBtnPadding: 16,
};

export const WithTripBuilder = Template.bind({});
WithTripBuilder.args = {
	assets,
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
	assets,
	link,
	hasTripBuilder: true,
	favBtnPadding: 16,
};
