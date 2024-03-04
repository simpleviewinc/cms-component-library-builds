import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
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

const meta: Meta = {
	title: 'Hooks/Use Toggle',
	component: Demo,
};

export default meta;

const Template: StoryFn = (args) => <Demo {...args} />;
export const Default = Template.bind({});
Default.args = {};
