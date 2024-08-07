import React, { useRef } from 'react';
import { Meta, StoryFn } from '@storybook/react';
import usePopover from './usePopover';
import useToggle from '../useToggle';

export type DemoProps = {
	position?: 'top' | 'bottom' | 'left' | 'right';
	gap?: number;
};

const Demo = ({ position = 'top', gap = 10 }: DemoProps) => {
	const [popover, trigger, id] = usePopover({
		position,
		gap,
	});

	return (
		<div
			style={{
				display: 'flex',
				justifyContent: 'center',
			}}
		>
			<button {...trigger}>Toggle Popover</button>
			<article
				{...popover}
				style={{
					width: '200px',
					height: '100px',
					backgroundColor: 'lightgray',
					borderRadius: '4px',
					...popover.style,
				}}
			>
				<button popovertarget={id}>Close</button>
				hello world! fsdfsd
			</article>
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
Default.args = {
	gap: 10,
};
Default.argTypes = {
	position: {
		control: 'select',
		options: ['top', 'bottom', 'left', 'right'],
		table: {
			type: { summary: 'select' },
			defaultValue: { summary: 'top' },
		},
	},
};
