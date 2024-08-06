import { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import LEOSlideLayout, { LEOSlideLayoutProps } from './LEOSlideLayout';
import DateComponent from '../../Date';
import { Text } from '../../Text';
import Rating from '../../Rating';
import DateRange from '../../DateRange';
import listingData from '../../../utils/test-data/LEO/ListingTestData';
import eventData from '../../../utils/test-data/LEO/EventTestData';
// import offerData from '../../../utils/test-data/LEO/OfferTestData';
import { GenerateSourcesProps } from '../../../hooks';
import Sticker from '../../Sticker';
import Button from '../../Button';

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

export default {
	title: 'Widgets/LEO Slide Layout',
	component: LEOSlideLayout,
} as Meta<typeof LEOSlideLayout>;

const Template: StoryFn<typeof LEOSlideLayout> = (
	args: LEOSlideLayoutProps,
) => {
	const { children, ...restArgs } = { ...args };
	return (
		<div style={{ maxWidth: '924px' }}>
			<LEOSlideLayout {...restArgs}>{children}</LEOSlideLayout>
		</div>
	);
};

export const Standard = Template.bind({});
Standard.args = {
	data: listingData[0],
	assetFormat,
	heading: 3,
};

export const Attraction = Template.bind({});
Attraction.args = {
	className: 'attraction',
	data: listingData[0],
	assetFormat,
	hasTripBuilder: true,
	heading: 3,
	children: (
		<>
			{listingData[0].region && (
				<Text
					as='p'
					variant='textSm'
					weight='medium'
				>
					{listingData[0].region}
				</Text>
			)}
			{listingData[1].tripadvisor?.rating && (
				<Text
					as='div'
					variant='textSm'
					weight='medium'
				>
					<Rating
						rating={listingData[1].tripadvisor?.rating}
						ratingLink={listingData[1].tripadvisor?.taurl}
					/>
				</Text>
			)}
		</>
	),
};

export const Event = Template.bind({});
Event.args = {
	className: 'event',
	data: eventData[0],
	assetFormat,
	heading: 3,
	contentLeft: eventData[0].nextDate && (
		<DateComponent
			variant='stickerVertical'
			sizeVariant='lg'
			date={eventData[0].nextDate}
		/>
	),
	stickerContent: eventData[0].nextDate && (
		<DateComponent
			variant='sticker'
			date={eventData[0].nextDate}
		/>
	),
	children: (
		<>
			{eventData[0].host && (
				<Text
					as='p'
					variant='textSm'
					weight='medium'
				>
					{eventData[0].host.title}
				</Text>
			)}
			<Text
				as='p'
				variant='textSm'
				weight='medium'
			>
				<DateRange
					startDate={
						eventData[0].startDate
							? eventData[0].startDate
							: undefined
					}
					endDate={
						eventData[0].endDate
							? eventData[0].endDate
							: undefined
					}
				/>
			</Text>
		</>
	),
};

export const RightContent = Template.bind({});
RightContent.args = {
	className: 'tour',
	data: listingData[1],
	assetFormat,
	heading: 3,
	contentRight: (
		<div
			style={{
				display: 'flex',
				gap: '4px',
				flexDirection: 'column',
				justifyContent: 'space-between',
			}}
		>
			<Sticker
				size='large'
				startIcon={{ name: 'tag' }}
				endIcon={{ name: 'angle-right' }}
				title='Deals'
			/>
			<Button style={{ display: 'inline-flex' }}>
				View Rates
			</Button>
		</div>
	),
	children: (
		<>
			{listingData[1].region && (
				<Text
					as='p'
					variant='textSm'
					weight='medium'
				>
					{listingData[1].region}
				</Text>
			)}
			{listingData[1].tripadvisor?.rating && (
				<Text
					as='div'
					variant='textSm'
					weight='medium'
				>
					<Rating
						rating={listingData[1].tripadvisor?.rating}
						ratingLink={listingData[1].tripadvisor?.taurl}
					/>
				</Text>
			)}
		</>
	),
};
