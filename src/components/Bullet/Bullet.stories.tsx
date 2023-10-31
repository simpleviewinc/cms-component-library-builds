import React from 'react';
import { ComponentMeta, ComponentStory } from '@storybook/react';
import Bullet from './Bullet';
import { IconProps } from '../Icon';
import { throwTestError } from '../../lib/ErrorTestComponent';

export default {
	title: 'Components/UI/Patterns/Bullet',
	component: Bullet,
} as ComponentMeta<typeof Bullet>;

const Template: ComponentStory<typeof Bullet> = (args) => (
	<Bullet {...args} />
);

export const TextMarker = Template.bind({});
TextMarker.args = {
	marker: '3',
};

export const IconMarker = Template.bind({});
IconMarker.args = {
	marker: {
		name: 'umbrella-beach',
		appearance: 'solid',
	} as IconProps,
};

export const ErrorBoundary: ComponentStory<typeof Bullet> = (args) => {
	return (
		<>
			<Bullet {...args} onClick={throwTestError} />
			<p style={{ padding: '1rem 0' }}>Click the Bullet above to throw an error.</p>
		</>
	);
};
ErrorBoundary.args = {
	marker: {
		name: 'bomb',
		appearance: 'solid',
	} as IconProps,
};
