import React, { HTMLAttributes, useRef } from 'react';
import { Meta, StoryFn } from '@storybook/react';
import usePopover from './usePopover';
import useToggle from '../useToggle';

export type DemoProps = {
	position?: 'top' | 'bottom' | 'left' | 'right';
	gap?: number;
	dismiss?: 'manual' | 'auto';
};

const popOverStyles = {
	width: '200px',
	backgroundColor: 'white',
	borderRadius: '4px',
	border: '1px solid lightgray',
	padding: '10px',
};

const closeButtonStyle = {
	display: 'block',
	borderRadius: '4px',
	marginInlineStart: 'auto',
	minWidth: '30px',
	height: '30px',
};

const description = `This is a hook that uses the Popover API to create
a floating element that can be toggled by a button. You can set the position, gap, and dismiss behavior of the popover.`;

// Extending the HTMLButtonElement with the popovertarget prop
interface HTMLButtonPopover extends HTMLAttributes<HTMLButtonElement> {
	popovertarget: string;
}

const Button: React.FC<HTMLButtonPopover> = ({ ...props }) => {
	return <button {...props} />;
};

const Demo = ({
	position = 'bottom',
	gap = 5,
	dismiss = 'manual',
}: DemoProps) => {
	const [popover, trigger, id] = usePopover<
		HTMLButtonPopover,
		HTMLDivElement
	>({
		position,
		gap,
		dismiss,
	});

	const [popover2, trigger2, id2] = usePopover<
		HTMLButtonPopover,
		HTMLDivElement
	>({
		position,
		gap,
		dismiss,
	});

	return (
		<div
			style={{
				display: 'flex',
				flexDirection: 'column',
				gap: '30px',
				justifyContent: 'center',
			}}
		>
			<div className='first-button'>
				<button {...trigger}>Toggle Popover</button>
				<article
					{...popover}
					style={{
						...popOverStyles,
						...popover.style,
					}}
				>
					<Button
						style={{
							display: 'block',
							borderRadius: '4px',
							marginInlineStart: 'auto',
							minWidth: '30px',
							height: '30px',
						}}
						popovertarget={id}
					>
						X
					</Button>
					It's a UNIX system! I know this!
				</article>{' '}
			</div>
			<div
				className='second-button'
				style={{ alignSelf: 'flex-end' }}
			>
				<button {...trigger2}>Toggle Popover</button>
				<article
					{...popover2}
					style={{
						...popOverStyles,
						...popover2.style,
					}}
				>
					<Button
						style={closeButtonStyle}
						popovertarget={id2}
					>
						X
					</Button>
					What's to be scared about? It's just a little hiccup
					in the power...
				</article>
			</div>
		</div>
	);
};

const meta: Meta = {
	title: 'Hooks/Use Popover',
	component: Demo,
	parameters: {
		docs: {
			description: {
				component: description,
			},
		},
	},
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
			defaultValue: { summary: 'bottom' },
		},
	},
	dismiss: {
		control: 'select',
		options: ['manual', 'auto'],
		table: {
			type: { summary: 'select' },
			defaultValue: { summary: 'manual' },
		},
	},
};
