import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import TripBuilderCounter, {
	type TripBuilderCounterProps,
} from './TripBuilderCounter';

export default {
	title: 'Widgets/Trip Builder Counter',
	component: TripBuilderCounter,
} as Meta<typeof TripBuilderCounter>;

const Template: StoryFn<typeof TripBuilderCounter> = (
	args: TripBuilderCounterProps,
) => {
	return (
		<div
			style={{
				display: 'flex',
				justifyContent: 'end',
				padding: 'var(--space-5)',
				background: 'var(--brand-600)',
			}}
		>
			<TripBuilderCounter {...args} />
		</div>
	);
};

export const Default = Template.bind({});
Default.args = {
	numberOfTripBuilderItems: 4,
};
