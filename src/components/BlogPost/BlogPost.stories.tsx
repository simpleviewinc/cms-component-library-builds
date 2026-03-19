import React from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import * as testData from '../../utils/test-data';
import BlogPost, { type BlogPostProps } from './BlogPost';
import blogDetailTestData from '../../utils/test-data/blog/BlogPostTestData';
import { images } from '../../utils/test-data/Widgets/image';
import { Text } from '../Text';
import ImageBoxGrid from '../ImageBoxGrid';
import { createArgs } from '../ImageTidbit/ImageTidbit.stories';
import { transformWidgetImagetoMediaType as avatarImageTransfrom } from '../Avatar/Avatar.stories';
import transformWidgetImageToMediaType from '../../stories/utils/transformWidgetImageToMediaType';
import WidgetImageType from '../../types/Widgets/ImageType';

export default {
	title: 'Modules / Blog Post',
	component: BlogPost,
	parameters: {
		layout: 'fullscreen',
	},
	argTypes: {
		updated: {
			table: {
				disable: true,
			},
		},
	},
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
	createArgs(testData.attraction),
	createArgs(testData.event),
	createArgs(testData.offer),
	createArgs(testData.blog),
	createArgs(testData.slide),
	createArgs(testData.restaurant),
];
const Template: StoryFn<typeof BlogPost> = (args: BlogPostProps) => {
	return <BlogPost {...args} />;
};

const sharedBlogProps = {
	title: blogDetailTestData[0].title,
	description: blogDetailTestData[0].description,
	categories: blogDetailTestData[0].categories?.map((cat) => ({
		title: cat.title as string,
		id: Number(cat._id),
	})),
	updated: blogDetailTestData[0].updated,
	tags: blogDetailTestData[0].tags?.map((tag) => ({
		title: tag.title as string,
		id: Number(tag._id),
	})),
	imageBoxProps: blogDetailTestData[0].image
		? {
				image: transformWidgetImageToMediaType(
					blogDetailTestData[0].image as WidgetImageType,
					[342, 198],
					[
						{
							minScreenWidth: '1000px',
							width: 1400,
							aspect: 1080 / 603,
						},
						{
							minScreenWidth: '600px',
							width: 1000,
							aspect: 754 / 419,
						},
					],
				),
		  }
		: undefined,
};

export const Default = Template.bind({});
Default.args = {
	...sharedBlogProps,
	avatarGroupProps: {
		headerText: blogDetailTestData[0].author?.name,
		avatarData: {
			avatarAsset: avatarImageTransfrom(
				blogDetailTestData[0].author?.image as WidgetImageType,
				'xl',
			),
			avatarDefaultAsset: defaultAvatarSVG,
		},
	},
	relatedBlogProps: {
		title: 'You May Also Like',
		slides: testYmalData,
		maxResults: 4,
	},
};

export const Custom = Template.bind({});
Custom.args = {
	...sharedBlogProps,
	avatarGroupProps: {
		headerText: blogDetailTestData[0].author?.name,
		avatarData: {
			avatarAsset: avatarImageTransfrom(
				blogDetailTestData[0].author?.image as WidgetImageType,
				'xl',
			),
			avatarDefaultAsset: defaultAvatarSVG,
		},
		sizeVariant: 'md',
	},
	relatedBlogProps: {
		title: 'You May Also Like',
		slides: testYmalData,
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
						image: transformWidgetImageToMediaType(
							images[1],
							[6, 4],
						),
						caption: `Lorem ipsum dolor sit amet, consectetur adipisicing elit. Doloribus iure ad eius nam voluptate ut tempora eveniet ipsam quo repellendus ducimus accusamus, deserunt ab similique itaque modi impedit minus labore.`,
					},
					{
						image: transformWidgetImageToMediaType(
							images[2],
							[6, 4],
						),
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
		image: transformWidgetImageToMediaType(
			images[3],
			[342, 198],
			[
				{
					minScreenWidth: '1000px',
					width: 1400,
					aspect: 1080 / 603,
				},
				{
					minScreenWidth: '600px',
					width: 1000,
					aspect: 754 / 419,
				},
			],
		),
		hidePhotoCredit: true,
		hidePhotoCreditIcon: true,
		caption: 'A custom caption',
	},
	avatarDateLocale: {
		options: { dateStyle: 'full' },
	},
};
