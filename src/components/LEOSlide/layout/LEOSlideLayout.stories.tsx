import { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import LEOSlideLayout, { LEOSlideLayoutProps } from './LEOSlideLayout';
import DateComponent from '../../Date';
import { Text } from '../../Text';
import Icon from '../../Icon';
import Rating from '../../Rating';
import DateRange from '../../DateRange';
import * as testData from '../../../utils/test-data';
import DifficultySticker from '../../DifficultySticker';
import Sticker from '../../Sticker';
import Button from '../../Button';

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
];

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
	data: {
		...testData.attraction,
		media: asset,
	},
	heading: 3,
};

export const Attraction = Template.bind({});
Attraction.args = {
	className: 'attraction',
	data: {
		...testData.attraction,
		hasTripBuilder: true,
		media: asset,
	},
	heading: 3,
	imageAspectRatio: [332, 230],
	children: (
		<>
			{testData.attraction.region && (
				<Text
					as='p'
					variant='textSm'
					weight='medium'
				>
					{testData.attraction.region.title}
				</Text>
			)}
			{testData.attraction.rating && (
				<Text
					as='div'
					variant='textSm'
					weight='medium'
				>
					<Rating
						rating={testData.attraction.rating.rating}
						ratingLink={testData.attraction.rating.link}
					/>
				</Text>
			)}
		</>
	),
};

export const Event = Template.bind({});
Event.args = {
	className: 'event',
	data: {
		...testData.event,
		media: [asset[0]],
	},
	heading: 3,
	imageAspectRatio: [332, 230],
	contentLeft: testData.event.nextDate && (
		<DateComponent
			variant='stickerVertical'
			sizeVariant='lg'
			date={testData.event.nextDate}
		/>
	),
	stickerContent: testData.event.nextDate && (
		<DateComponent
			variant='sticker'
			date={testData.event.nextDate}
		/>
	),
	children: (
		<>
			{testData.event.venue && (
				<Text
					as='p'
					variant='textSm'
					weight='medium'
				>
					{testData.event.venue.title}
				</Text>
			)}
			<Text
				as='p'
				variant='textSm'
				weight='medium'
			>
				<DateRange
					startDate={
						testData.event.startDate
							? testData.event.startDate
							: undefined
					}
					endDate={
						testData.event.endDate
							? testData.event.endDate
							: undefined
					}
				/>
			</Text>
		</>
	),
};

export const Trail = Template.bind({});
Trail.args = {
	className: 'trail',
	data: {
		...testData.trail,
		media: asset,
	},
	heading: 3,
	imageAspectRatio: [332, 230],
	stickerContent: testData.trail.difficulty && (
		<DifficultySticker level={testData.trail.difficulty} />
	),
	children: (
		<>
			{testData.trail.region && (
				<Text
					as='p'
					variant='textSm'
					weight='medium'
				>
					{testData.trail.region.title}
				</Text>
			)}
			<Text
				as='p'
				variant='textSm'
				weight='medium'
			>
				{testData.trail.tags && testData.trail.tags[0].title}
			</Text>
			<Text
				as='div'
				variant='textSm'
				weight='medium'
				style={{ display: 'flex', alignItems: 'center' }}
			>
				<Icon
					name='person-hiking'
					iconSize='sm'
					widthType='fixed'
				/>
				{testData.trail.distance}
			</Text>
		</>
	),
};

export const RightContent = Template.bind({});
RightContent.args = {
	className: 'tour',
	data: {
		...testData.tour,
		media: asset,
	},
	heading: 3,
	imageAspectRatio: [332, 230],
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
			{testData.tour.region && (
				<Text
					as='p'
					variant='textSm'
					weight='medium'
				>
					{testData.tour.region.title}
				</Text>
			)}
			{testData.tour.rating && (
				<Text
					as='div'
					variant='textSm'
					weight='medium'
				>
					<Rating
						rating={testData.tour.rating.rating}
						ratingLink={testData.tour.rating.link}
					/>
				</Text>
			)}
		</>
	),
};
