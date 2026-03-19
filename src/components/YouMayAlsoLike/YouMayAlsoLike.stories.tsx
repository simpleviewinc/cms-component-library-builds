import React from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import * as testData from '../../utils/test-data';
import { createArgs } from '../ImageTidbit/ImageTidbit.stories';
import YouMayAlsoLike, {
	type YouMayAlsoLikeProps,
} from './YouMayAlsoLike';

const testYmalData = [
	createArgs(testData.attraction),
	createArgs(testData.event),
	createArgs(testData.offer),
	createArgs(testData.blog),
	createArgs(testData.slide),
	createArgs(testData.restaurant),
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
				paddingBlock: '2rem',
			}}
		>
			<YouMayAlsoLike
				{...args}
				style={{ margin: '0 auto' }}
			/>
		</div>
	);
};

export const Default = Template.bind({});
Default.args = {
	title: 'You May Also Like',
	slides: testYmalData,
	maxResults: 4,
};
