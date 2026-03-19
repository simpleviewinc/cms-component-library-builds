import React from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import useToggle from './useToggle';

const Demo = () => {
	const [state, toggle] = useToggle(true);
	return (
		<div>
			<p>Current Toggle State: {state.toString()}</p>
			<button onClick={toggle}>Toggle State</button>
		</div>
	);
};

export default {
	title: 'Hooks/Use Toggle',
	component: Demo,
} as Meta<typeof Demo>;

const Template: StoryFn = (args) => <Demo {...args} />;
export const Default = Template.bind({});
Default.args = {};
