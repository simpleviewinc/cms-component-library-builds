import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import TripBuilder, { type TripBuilderProps } from './TripBuilder';

export default {
	title: 'Widgets/Trip Builder Counter',
	component: TripBuilder,
} as Meta<typeof TripBuilder>;

const Template: StoryFn<typeof TripBuilder> = (
	args: TripBuilderProps,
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
			<TripBuilder {...args} />
		</div>
	);
};

export const Default = Template.bind({});
Default.args = {
	numberOfTripBuilderItems: 4,
};
