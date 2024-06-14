import { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import { LinkAsset, WrapLink } from '../Link';
import ListingMedia, { ListingMediaProps } from './ListingMedia';
import { Text } from '../Text';
import Rating from '../Rating';
import './ListingMediaStoryDemo.css';

const asset = [
	{
		sources: [
			{
				imageUrl:
					'https://images.unsplash.com/photo-1707343848723-bd87dea7b118?q=80&w=1920&auto=format&fit=crop',
			},
		],
		defaultSource: {
			imageUrl:
				'https://images.unsplash.com/photo-1707343848723-bd87dea7b118?q=80&w=375&auto=format&fit=crop',
		},
		altText: 'alt text 1',
		id: '1',
	},
	{
		sources: [
			{
				imageUrl:
					'https://images.unsplash.com/photo-1611601184963-9d1de9b79ff3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2970&q=80',
			},
		],
		defaultSource: {
			imageUrl:
				'https://images.unsplash.com/photo-1611601184963-9d1de9b79ff3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2970&q=80',
		},
		altText: 'alt text 2',
		id: '2',
	},
	{
		sources: [
			{
				imageUrl:
					'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2970&q=80',
			},
		],
		defaultSource: {
			imageUrl:
				'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2970&q=80',
		},
		altText: 'alt text 3',
		id: '3',
	},
	{
		sources: [
			{
				imageUrl:
					'https://images.unsplash.com/photo-1550707227-6140ec0a5044?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2748&q=80',
			},
		],
		defaultSource: {
			imageUrl:
				'https://images.unsplash.com/photo-1550707227-6140ec0a5044?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2748&q=80',
		},
		altText: 'alt text 4',
		id: '4',
	},
	{
		sources: [
			{
				imageUrl:
					'https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2970&q=80',
			},
		],
		defaultSource: {
			imageUrl:
				'https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2970&q=80',
		},
		altText: 'alt text 6',
		id: '6',
	},
	{
		sources: [
			{
				imageUrl:
					'https://images.unsplash.com/photo-1528605248644-14dd04022da1?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2970&q=80',
			},
		],
		defaultSource: {
			imageUrl:
				'https://images.unsplash.com/photo-1528605248644-14dd04022da1?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2970&q=80',
		},
		altText: 'alt text 5',
		id: '5',
	},
];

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
	link,
	aspectRatio: [332, 230],
	hasTripBuilder: false,
	favBtnPadding: 16,
};

export const WithTripBuilder = Template.bind({});
WithTripBuilder.args = {
	asset,
	link,
	hasTripBuilder: true,
	aspectRatio: [332, 230],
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
						rating={4}
						colorVariant='black'
						ratingType='tripAdvisor'
						ratingLink='http://google.com'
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
const determineAspectRatio: [number, number] =
	window.innerWidth > 600 ? [332, 230] : [342, 230];
LEODemo.args = {
	asset,
	link,
	hasTripBuilder: true,
	aspectRatio: determineAspectRatio,
	favBtnPadding: 16,
};
