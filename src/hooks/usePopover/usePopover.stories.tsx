import React, { useRef } from 'react';
import { Meta, StoryFn } from '@storybook/react';
import usePopover from './usePopover';
import useToggle from '../useToggle';

const Demo = () => {
	const ref = useRef<HTMLButtonElement>(null);
	const [state, toggle] = useToggle(true);
	const popover = usePopover(ref);
	return (
		<div>
			<button
				ref={ref}
				onClick={toggle}
			>
				Toggle Popover
			</button>
			{popover(
				<p style={{ display: state ? 'block' : 'none' }}>
					hello world!
				</p>,
			)}
		</div>
	);
};

const meta: Meta = {
	title: 'Hooks/Use Popover',
	component: Demo,
};

export default meta;

const Template: StoryFn = (args) => <Demo {...args} />;
export const Default = Template.bind({});
Default.args = {};
