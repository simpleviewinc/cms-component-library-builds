import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { listingsCategoryMap } from '../../utils/test-data';
import BlogPost, { type BlogPostProps } from './BlogPost';
import blogDetailTestData from '../../utils/test-data/blog/BlogPostTestData';
import { images } from '../../utils/test-data/Widgets/image';
import { Text } from '../Text';
import ImageBoxGrid from '../ImageBoxGrid';

export default {
  title: 'Modules / Blog Post',
  component: BlogPost,
  parameters: {
    layout: 'fullwidth'
  }
} as Meta<typeof BlogPost>;

const defaultAvatarSVG = (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='28'
		height='28'
		viewBox='0 0 28 28'
		fill='none'
	>
		<path
			d='M23.3334 24.5C23.3334 22.8718 23.3334 22.0578 23.1325 21.3953C22.68 19.9039 21.5129 18.7367 20.0214 18.2843C19.359 18.0833 18.5449 18.0833 16.9167 18.0833H11.0834C9.45526 18.0833 8.64118 18.0833 7.97875 18.2843C6.48728 18.7367 5.32013 19.9039 4.86769 21.3953C4.66675 22.0578 4.66675 22.8718 4.66675 24.5M19.2501 8.75C19.2501 11.6495 16.8996 14 14.0001 14C11.1006 14 8.75008 11.6495 8.75008 8.75C8.75008 5.85051 11.1006 3.5 14.0001 3.5C16.8996 3.5 19.2501 5.85051 19.2501 8.75Z'
			stroke='#475467'
			strokeWidth='2.33333'
			strokeLinecap='round'
			strokeLinejoin='round'
		/>
	</svg>
);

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

const Template: StoryFn<typeof BlogPost> = (
  args: BlogPostProps,
) => {
  return <BlogPost {...args} />;
};

export const Default = Template.bind({});
Default.args = {
	data: blogDetailTestData[0],
	avatarDefaultAsset: defaultAvatarSVG,
	relatedBlogProps: {
		title: 'You May Also Like',
		data: [
			{ data: testYmalData[0], heading: 4, dataType: 'blog' },
			{ data: testYmalData[1], heading: 4, dataType: 'blog' },
			{ data: testYmalData[2], heading: 4, dataType: 'blog' },
			{ data: testYmalData[3], heading: 4, dataType: 'blog' },
		],
    maxResults: 4,
		listingsCategoryMap,
	},
};

export const Custom = Template.bind({});
Custom.args = {
	data: blogDetailTestData[0],
	avatarDefaultAsset: defaultAvatarSVG,
	avatarSizeVariant: 'md',
	relatedBlogProps: {
		title: 'You May Also Like',
		data: [
			{ data: testYmalData[0], heading: 4, dataType: 'blog' },
			{ data: testYmalData[1], heading: 4, dataType: 'blog' },
			{ data: testYmalData[2], heading: 4, dataType: 'blog' },
			{ data: testYmalData[3], heading: 4, dataType: 'blog' },
			{ data: testYmalData[4], heading: 4, dataType: 'blog' },
		],
		listingsCategoryMap,
		maxResults: 5,
	},
	children: (
		<div style={{ margin: '20px auto' }}>
			<div
				style={{
					maxWidth: 'var(--width-text)',
					margin: '0 auto',
				}}
			>
				<Text as='h2'>Heading Style 2</Text>
				<p>
					Lorem ipsum dolor sit amet consectetur adipisicing
					elit. Repudiandae ducimus iure vero aliquam omnis
					ipsum impedit eveniet, ab eum voluptatibus sint
					maiores ea incidunt. Voluptas eius maxime aperiam
					temporibus modi?
				</p>
				<Text as='h3'>Heading Style 3</Text>
				<p>
					Lorem, ipsum dolor sit amet consectetur adipisicing
					elit. Quos velit, quaerat sunt dolorum, odio fugiat
					esse eligendi cum minus, doloremque omnis aliquid!
					Deserunt dolorem voluptate inventore est provident
					suscipit vero.
				</p>
			</div>
			<ImageBoxGrid
				style={{
					maxWidth: 'var(--width-media)',
					margin: '0 auto',
					padding: '0',
				}}
				images={[
					{
						image: images[1],
						caption: `Lorem ipsum dolor sit amet, consectetur adipisicing elit. Doloribus iure ad eius nam voluptate ut tempora eveniet ipsam quo repellendus ducimus accusamus, deserunt ab similique itaque modi impedit minus labore.`,
					},
					{
						image: images[2],
						hidePhotoCredit: true,
					},
				]}
			/>
			<div
				style={{
					maxWidth: 'var(--width-text)',
					margin: '0 auto',
				}}
			>
				<Text as='h4'>Heading Style 4</Text>
				<p>
					Lorem ipsum dolor sit amet consectetur adipisicing
					elit. Voluptates exercitationem dolores vitae, a
					repellendus nemo facere libero optio. Delectus
					officiis fugiat libero, nesciunt mollitia cum omnis.
					Accusamus blanditiis a necessitatibus!
				</p>
			</div>
		</div>
	),
	imageBoxProps: {
		image: images[3],
		hidePhotoCredit: true,
		hidePhotoCreditIcon: true,
		caption: 'A custom caption',
	},
	avatarDateLocale: {
		options: { dateStyle: 'full' },
	},
};
