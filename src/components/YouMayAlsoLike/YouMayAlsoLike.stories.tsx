import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { listingsCategoryMap } from '../../utils/test-data';
import YouMayAlsoLike, {
	type YouMayAlsoLikeProps,
} from './YouMayAlsoLike';

const testYmalData = [
	{
		id: '668582b533ff9772dd2b93fe',
		title: 'Editorial Blog Widgets',
		image: {
			alt_text: 'Summit 2024',
			resource: {
				raw: {
					resource_type: 'image',
					format: 'jpg',
					pages: 1,
					public_id:
						'clients/base/2024_Simpleview_MKE_086__99ada467-2f7d-4424-bee0-5ec080a7e9b6',
				},
			},
			title: 'Summit 2024',
		},
		url: '/blog/post/editorial-blog-widgets/',
		description:
			'Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam, deserunt ipsa totam quam quo nulla hic eos libero voluptatibus architecto vitae quibusdam porro iste nam saepe cum ratione! Alias, nesciunt!',
	},
	{
		id: '668582b533ff9772dd2b93fg',
		title: 'Editorial Blog Widgets 2',
		image: {
			alt_text: 'Summit 2025',
			resource: {
				raw: {
					resource_type: 'image',
					format: 'jpg',
					pages: 1,
					public_id:
						'clients/base/2024_Simpleview_MKE_086__99ada467-2f7d-4424-bee0-5ec080a7e9b6',
				},
			},
			title: 'Summit 2025',
		},
		url: '/blog/post/editorial-blog-widgets-2/',
		description:
			'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Libero fugiat natus eius quibusdam tempora, molestias mollitia vero amet possimus quis aliquam consectetur eligendi hic esse sequi corrupti autem commodi dolores.',
	},
	{
		id: '668582b533ff9772dd2b93fh',
		title: 'Editorial Blog Widgets 3',
		image: {
			alt_text: 'Summit 2025',
			resource: {
				raw: {
					resource_type: 'image',
					format: 'jpg',
					pages: 1,
					public_id:
						'clients/base/2024_Simpleview_MKE_086__99ada467-2f7d-4424-bee0-5ec080a7e9b6',
				},
			},
			title: 'Summit 2025',
		},
		url: '/blog/post/editorial-blog-widgets-3/',
		description:
			'Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore in doloremque exercitationem fugiat labore, quisquam ad quasi. Nesciunt pariatur optio, commodi nobis earum voluptate molestias quidem nihil fugit consectetur! Obcaecati?',
	},
	{
		id: '668582b533ff9772dd2b93fi',
		title: 'Editorial Blog Widgets 4',
		image: {
			alt_text: 'Summit 2025',
			resource: {
				raw: {
					resource_type: 'image',
					format: 'jpg',
					pages: 1,
					public_id:
						'clients/base/2024_Simpleview_MKE_086__99ada467-2f7d-4424-bee0-5ec080a7e9b6',
				},
			},
			title: 'Summit 2025',
		},
		url: '/blog/post/editorial-blog-widgets-4/',
		description:
			'Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatum labore perspiciatis dolor nemo repellendus harum quae nam, omnis, sint quam minima enim officia id tenetur perferendis magnam eum quasi exercitationem.',
	},
	{
		id: '668582b533ff9772dd2b93fj',
		title: 'Editorial Blog Widgets 5',
		image: {
			alt_text: 'Summit 2025',
			resource: {
				raw: {
					resource_type: 'image',
					format: 'jpg',
					pages: 1,
					public_id:
						'clients/base/2024_Simpleview_MKE_086__99ada467-2f7d-4424-bee0-5ec080a7e9b6',
				},
			},
			title: 'Summit 2025',
		},
		url: '/blog/post/editorial-blog-widgets-5/',
		description:
			'Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatum labore perspiciatis dolor nemo repellendus harum quae nam, omnis, sint quam minima enim officia id tenetur perferendis magnam eum quasi exercitationem.',
	},
];

export default {
	title: 'Widgets/ You May Also Like',
	component: YouMayAlsoLike,
	parameters: {
		layout: 'fullscreen',
	},
} as Meta<typeof YouMayAlsoLike>;

const Template: StoryFn<typeof YouMayAlsoLike> = (
	args: YouMayAlsoLikeProps,
) => {
	return (
		<div
			style={{
				paddingInline: 'var(--page-margin)',
				paddingBlock: '2rem',
			}}
		>
			<YouMayAlsoLike {...args} />
		</div>
	);
};

export const Default = Template.bind({});
Default.args = {
	title: 'You May Also Like',
	data: [
		{ data: testYmalData[0], heading: 4, dataType: 'blog' },
		{ data: testYmalData[1], heading: 4, dataType: 'blog' },
		{ data: testYmalData[2], heading: 4, dataType: 'blog' },
		{ data: testYmalData[3], heading: 4, dataType: 'blog' },
		{ data: testYmalData[4], heading: 4, dataType: 'blog' },
	],
	listingsCategoryMap,
};
