import { Meta, StoryFn } from '@storybook/react-webpack5';
import React from 'react';
import LEOBullets, { LEOBulletsProps } from './LEOBullets';

export default {
	title: 'Widgets/LEO Bullets',
	component: LEOBullets,
	parameters: {
		layout: 'fullscreen',
	},
} as Meta<typeof LEOBullets>;

const Template: StoryFn<typeof LEOBullets> = (
	args: LEOBulletsProps,
) => {
	return <LEOBullets {...args} />;
};

export const Amenities = Template.bind({});
Amenities.args = {
	items: [
		{
			id: 1,
			groups: [
				{
					id: 1,
					title: 'Guest Room Details',
					fields: [
						{
							id: 1,
							label: 'Pottery',
							type: 'Yes/No',
							value: 'Yes',
						},
						{
							id: 2,
							label: 'RLQA 2',
							type: 'Text Area',
							value: 'Bla bla bla bla',
						},
						{
							id: 3,
							label: 'Get in contact',
							type: 'Email',
							value: 'demo+123@example.com',
						},
						{
							id: 4,
							label: 'View our work',
							type: 'URL',
							value: 'www.example.com',
						},
						{
							id: 5,
							label: 'Swimming Pool',
							type: 'File Upload',
							value: 'www.example.com',
						},
						{
							id: 6,
							label: 'Features',
							type: 'Multi-Select',
							value: [
								{
									id: 1,
									value: 'Pool',
								},
								{
									id: 2,
									value: 'Hot tub',
								},
								{
									id: 3,
									value: 'Gym',
								},
								{
									id: 4,
									value: 'Sauna',
								},
							],
						},
						{
							id: 7,
							label: 'Cost',
							type: 'Currency',
							value: '$123',
						},
					],
				},
			],
		},
	],
};
