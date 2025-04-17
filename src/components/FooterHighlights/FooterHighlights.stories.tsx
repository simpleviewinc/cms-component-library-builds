import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import FooterHighlights, {
	type FooterHighlightsProps,
} from './FooterHighlights';
import Icon from '../Icon';

export default {
	title: 'Widgets/Footer Highlights',
	component: FooterHighlights,
} as Meta<typeof FooterHighlights>;

const Template: StoryFn<typeof FooterHighlights> = (
	args: FooterHighlightsProps,
) => {
	return <FooterHighlights {...args} />;
};

export const OneSlide = Template.bind({});
OneSlide.args = {
	slides: [
		{
			title: 'Call to Action Title',
			description:
				'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
			image: {
				id: 'image-id',
				altText: 'dummy text',
				sources: [
					{
						imageUrl:
							'https://picsum.photos/seed/footer-highlights-1/1200/350',
						minScreenWidth: '900px',
						width: 1200,
						imageFormat: 'jpg',
					},
					{
						imageUrl:
							'https://picsum.photos/seed/footer-highlights-1/900/350',
						minScreenWidth: '600px',
						width: 900,
						imageFormat: 'jpg',
					},
					{
						imageUrl:
							'https://picsum.photos/seed/footer-highlights-1/600/350',
						minScreenWidth: '400px',
						width: 600,
						imageFormat: 'jpg',
					},
				],
				defaultSource: {
					imageUrl:
						'https://picsum.photos/seed/footer-highlights-1/400/450',
				},
			},
			link: {
				url: 'https://simpleviewinc.com',
			},
			icon: (
				<Icon
					name='cactus'
					appearance='solid'
					widthType='inherit'
					iconSize='custom'
					style={{ fontSize: '63px', color: 'white' }}
				/>
			),
		},
	],
};

export const TwoSlides = Template.bind({});
TwoSlides.args = {
	slides: [
		{
			title: 'Call to Action Title',
			description:
				'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
			image: {
				id: 'image-id',
				altText: 'dummy text',
				sources: [
					{
						imageUrl:
							'https://picsum.photos/seed/footer-highlights-1/600/350',
						minScreenWidth: '1000px',
						width: 600,
						imageFormat: 'jpg',
					},
					{
						imageUrl:
							'https://picsum.photos/seed/footer-highlights-1/1000/350',
						minScreenWidth: '600px',
						width: 1000,
						imageFormat: 'jpg',
					},
					{
						imageUrl:
							'https://picsum.photos/seed/footer-highlights-1/600/350',
						minScreenWidth: '400px',
						width: 600,
						imageFormat: 'jpg',
					},
				],
				defaultSource: {
					imageUrl:
						'https://picsum.photos/seed/footer-highlights-1/400/450',
				},
			},
			link: {
				url: 'https://simpleviewinc.com',
			},
			icon: (
				<Icon
					name='cactus'
					appearance='solid'
					widthType='inherit'
					iconSize='custom'
					style={{ fontSize: '63px', color: 'white' }}
				/>
			),
		},
		{
			title: 'Second Call to Action',
			description:
				'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
			image: {
				id: 'image-id-2',
				altText: 'dummy text',
				sources: [
					{
						imageUrl:
							'https://picsum.photos/seed/footer-highlights-2/600/350',
						minScreenWidth: '1000px',
						width: 600,
						imageFormat: 'jpg',
					},
					{
						imageUrl:
							'https://picsum.photos/seed/footer-highlights-2/1000/350',
						minScreenWidth: '600px',
						width: 1000,
						imageFormat: 'jpg',
					},
					{
						imageUrl:
							'https://picsum.photos/seed/footer-highlights-2/600/350',
						minScreenWidth: '400px',
						width: 600,
						imageFormat: 'jpg',
					},
				],
				defaultSource: {
					imageUrl:
						'https://picsum.photos/seed/footer-highlights-2/400/450',
				},
			},
			link: {
				url: 'https://simpleviewinc.com',
			},
			icon: (
				<Icon
					name='cactus'
					appearance='solid'
					widthType='inherit'
					iconSize='custom'
					style={{ fontSize: '63px', color: 'white' }}
				/>
			),
		},
	],
};

export const ThreeSlides = Template.bind({});
ThreeSlides.args = {
	slides: [
		{
			title: 'Call to Action Title',
			description:
				'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
			image: {
				id: 'image-id',
				altText: 'dummy text',
				sources: [
					{
						imageUrl:
							'https://picsum.photos/seed/footer-highlights-1/400/350',
						minScreenWidth: '1000px',
						width: 400,
						imageFormat: 'jpg',
					},
					{
						imageUrl:
							'https://picsum.photos/seed/footer-highlights-1/1000/350',
						minScreenWidth: '600px',
						width: 1000,
						imageFormat: 'jpg',
					},
					{
						imageUrl:
							'https://picsum.photos/seed/footer-highlights-1/600/350',
						minScreenWidth: '400px',
						width: 600,
						imageFormat: 'jpg',
					},
				],
				defaultSource: {
					imageUrl:
						'https://picsum.photos/seed/footer-highlights-1/400/450',
				},
			},
			link: {
				url: 'https://simpleviewinc.com',
			},
			icon: (
				<Icon
					name='cactus'
					appearance='solid'
					widthType='inherit'
					iconSize='custom'
					style={{ fontSize: '63px', color: 'white' }}
				/>
			),
		},
		{
			title: 'Second Call to Action',
			description:
				'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
			image: {
				id: 'image-id-2',
				altText: 'dummy text',
				sources: [
					{
						imageUrl:
							'https://picsum.photos/seed/footer-highlights-2/400/350',
						minScreenWidth: '1000px',
						width: 400,
						imageFormat: 'jpg',
					},
					{
						imageUrl:
							'https://picsum.photos/seed/footer-highlights-2/1000/350',
						minScreenWidth: '600px',
						width: 1000,
						imageFormat: 'jpg',
					},
					{
						imageUrl:
							'https://picsum.photos/seed/footer-highlights-2/600/350',
						minScreenWidth: '400px',
						width: 600,
						imageFormat: 'jpg',
					},
				],
				defaultSource: {
					imageUrl:
						'https://picsum.photos/seed/footer-highlights-2/400/450',
				},
			},
			link: {
				url: 'https://simpleviewinc.com',
			},
			icon: (
				<Icon
					name='cactus'
					appearance='solid'
					widthType='inherit'
					iconSize='custom'
					style={{ fontSize: '63px', color: 'white' }}
				/>
			),
		},
		{
			title: 'Third Call to Action',
			description:
				'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
			image: {
				id: 'image-id-3',
				altText: 'dummy text',
				sources: [
					{
						imageUrl:
							'https://picsum.photos/seed/footer-highlights-33/400/350',
						minScreenWidth: '1000px',
						width: 400,
						imageFormat: 'jpg',
					},
					{
						imageUrl:
							'https://picsum.photos/seed/footer-highlights-33/1000/350',
						minScreenWidth: '600px',
						width: 1000,
						imageFormat: 'jpg',
					},
					{
						imageUrl:
							'https://picsum.photos/seed/footer-highlights-33/600/350',
						minScreenWidth: '400px',
						width: 600,
						imageFormat: 'jpg',
					},
				],
				defaultSource: {
					imageUrl:
						'https://picsum.photos/seed/footer-highlights-33/400/450',
				},
			},
			link: {
				url: 'https://simpleviewinc.com',
			},
			icon: (
				<Icon
					name='cactus'
					appearance='solid'
					widthType='inherit'
					iconSize='custom'
					style={{ fontSize: '63px', color: 'white' }}
				/>
			),
		},
	],
};

export const FourSlides = Template.bind({});
FourSlides.args = {
	slides: [
		{
			title: 'Max of 3 Slides',
			description: 'Only the first 3 slides will be displayed',
			image: {
				id: 'image-id',
				altText: 'dummy text',
				sources: [
					{
						imageUrl:
							'https://picsum.photos/seed/footer-highlights-1/400/350',
						minScreenWidth: '1000px',
						width: 400,
						imageFormat: 'jpg',
					},
					{
						imageUrl:
							'https://picsum.photos/seed/footer-highlights-1/1000/350',
						minScreenWidth: '600px',
						width: 1000,
						imageFormat: 'jpg',
					},
					{
						imageUrl:
							'https://picsum.photos/seed/footer-highlights-1/600/350',
						minScreenWidth: '400px',
						width: 600,
						imageFormat: 'jpg',
					},
				],
				defaultSource: {
					imageUrl:
						'https://picsum.photos/seed/footer-highlights-1/400/450',
				},
			},
			link: {
				url: 'https://simpleviewinc.com',
			},
			icon: (
				<Icon
					name='cactus'
					appearance='solid'
					widthType='inherit'
					iconSize='custom'
					style={{ fontSize: '63px', color: 'white' }}
				/>
			),
		},
		{
			title: 'Second Call to Action',
			description:
				'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
			image: {
				id: 'image-id-2',
				altText: 'dummy text',
				sources: [
					{
						imageUrl:
							'https://picsum.photos/seed/footer-highlights-2/400/350',
						minScreenWidth: '1000px',
						width: 400,
						imageFormat: 'jpg',
					},
					{
						imageUrl:
							'https://picsum.photos/seed/footer-highlights-2/1000/350',
						minScreenWidth: '600px',
						width: 1000,
						imageFormat: 'jpg',
					},
					{
						imageUrl:
							'https://picsum.photos/seed/footer-highlights-2/600/350',
						minScreenWidth: '400px',
						width: 600,
						imageFormat: 'jpg',
					},
				],
				defaultSource: {
					imageUrl:
						'https://picsum.photos/seed/footer-highlights-2/400/450',
				},
			},
			link: {
				url: 'https://simpleviewinc.com',
			},
			icon: (
				<Icon
					name='cactus'
					appearance='solid'
					widthType='inherit'
					iconSize='custom'
					style={{ fontSize: '63px', color: 'white' }}
				/>
			),
		},
		{
			title: 'Third Call to Action',
			description:
				'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
			image: {
				id: 'image-id-3',
				altText: 'dummy text',
				sources: [
					{
						imageUrl:
							'https://picsum.photos/seed/footer-highlights-33/400/350',
						minScreenWidth: '1000px',
						width: 400,
						imageFormat: 'jpg',
					},
					{
						imageUrl:
							'https://picsum.photos/seed/footer-highlights-33/1000/350',
						minScreenWidth: '600px',
						width: 1000,
						imageFormat: 'jpg',
					},
					{
						imageUrl:
							'https://picsum.photos/seed/footer-highlights-33/600/350',
						minScreenWidth: '400px',
						width: 600,
						imageFormat: 'jpg',
					},
				],
				defaultSource: {
					imageUrl:
						'https://picsum.photos/seed/footer-highlights-33/400/450',
				},
			},
			link: {
				url: 'https://simpleviewinc.com',
			},
			icon: (
				<Icon
					name='cactus'
					appearance='solid'
					widthType='inherit'
					iconSize='custom'
					style={{ fontSize: '63px', color: 'white' }}
				/>
			),
		},
		{
			title: 'Fourth Call to Action',
			description:
				'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
			image: {
				id: 'image-id-4',
				altText: 'dummy text',
				sources: [
					{
						imageUrl:
							'https://picsum.photos/seed/footer-highlights-4/400/350',
						minScreenWidth: '1000px',
						width: 400,
						imageFormat: 'jpg',
					},
					{
						imageUrl:
							'https://picsum.photos/seed/footer-highlights-4/1000/350',
						minScreenWidth: '600px',
						width: 1000,
						imageFormat: 'jpg',
					},
					{
						imageUrl:
							'https://picsum.photos/seed/footer-highlights-4/600/350',
						minScreenWidth: '400px',
						width: 600,
						imageFormat: 'jpg',
					},
				],
				defaultSource: {
					imageUrl:
						'https://picsum.photos/seed/footer-highlights-4/400/450',
				},
			},
			link: {
				url: 'https://simpleviewinc.com',
			},
			icon: (
				<Icon
					name='cactus'
					appearance='solid'
					widthType='inherit'
					iconSize='custom'
					style={{ fontSize: '63px', color: 'white' }}
				/>
			),
		},
	],
};
