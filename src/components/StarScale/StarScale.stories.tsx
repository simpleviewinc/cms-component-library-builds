import React, { Fragment } from 'react';
import { ComponentMeta, ComponentStory } from '@storybook/react';
import StarScale from './StarScale';

export default {
	title: 'Star Scale',
	component: StarScale,
} as ComponentMeta<typeof StarScale>;

export const Stars: ComponentStory<typeof StarScale> = (_) => {
	return (
		<>
			<StarScale
				level={1}
				data-testid='test-id'
			/>
			<StarScale level={1.5} />
			<StarScale level={2} />
			<StarScale level={2.5} />
			<StarScale level={3} />
			<StarScale level={3.5} />
			<StarScale level={4} />
			<StarScale level={4.5} />
			<StarScale level={5} />
		</>
	);
};
