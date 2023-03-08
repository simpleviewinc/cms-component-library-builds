import React from 'react';
import { Story, Meta } from '@storybook/react';
import { DetailsType } from '../../types/details';
import useDetailsValidation from './useDetailsValidation';

const details: DetailsType = {
	title: 'Test Title',
	credits: 'Klyve Gorber',
	link: {
		url: 'https://kylejorve.com',
	},
	description: `Forget the fat lady! You're obsessed with the fat lady! Drive us out of here! So you two dig up, dig up dinosaurs? Checkmate... Yes, Yes, without the oops! Must go faster... go, go, go, go, go! Yeah, but John, if The Pirates of the Caribbean breaks down, the pirates don't eat the tourists.`,
	primaryCategory: {
		id: 0,
		name: 'category',
	},
	categories: [
		{
			name: 'Stuff',
			id: 0,
		},
		{
			name: 'Things',
			id: 1,
		},
		{
			name: 'Other',
			id: 2,
		},
	],
	region: 'Tersing',
	priceLevel: 3,
	startDate: new Date('2023-02-01'),
	endDate: new Date('2023-05-02'),
	nextDate: new Date('2023-02-25'),
	publishDate: new Date('2023-02-01T21:00:41.525Z'),
	location: 'Auerstel',
	timeRange: 5.5,
	difficulty: 'hard',
	distance: 5.5,
};
const styles = {
	maxWidth: 'none',
	padding: '1rem',
	marginBottom: '2rem',
	borderRadius: '8px',
	backgroundColor: '#eaeaea',
	overflow: 'hidden',
};

const Demo = () => {
	const { detailList, listContents } = useDetailsValidation(details);

	return (
		<div>
			<h2>Initial Input:</h2>
			<pre style={styles}>
				<code>{`${JSON.stringify(details, null, 4)}`}</code>
			</pre>

			<h2>
				<code>detailList</code> Output:
			</h2>
			<pre style={styles}>
				<code>{`${JSON.stringify(detailList, null, 4)}`}</code>
			</pre>

			<h2>
				<code>listContents</code> Output:
			</h2>
			<pre style={styles}>
				<code>
					{`${JSON.stringify(listContents, null, 4)}`}
				</code>
			</pre>
		</div>
	);
};

const meta: Meta = {
	title: 'useDetailsValidation',
	component: Demo,
	parameters: {
		docs: {
			description: {
				component: `The useDetailsValidation hook takes a data object and returns two new objects: detailList and listContents. detailList contains getter functions that validate every piece of data. listContents' properties pertain to different card "types" (accommodation, restaurant, event, etc.), and each contain an array of details that can be found on those card types.`,
			},
		},
	},
};

export default meta;

export const Default: Story = () => <Demo />;
