import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import usePopover from './usePopover';
import { SVComponentWithChildren } from '../../types/shared';
import type { PopoverArgs } from './usePopover';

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

type HTMLButtonPopover = {
	popovertarget?: string;
} & SVComponentWithChildren &
	React.ButtonHTMLAttributes<HTMLButtonElement>;

const Button: React.FC<HTMLButtonPopover> = ({ ...props }) => {
	return <button {...props} />;
};

const Demo = ({
	position = 'bottom',
	alignment = 'center',
	gap = 5,
	dismiss = 'auto',
}: PopoverArgs) => {
	const [popover, trigger, id] = usePopover<HTMLElement, HTMLElement>(
		{
			position,
			gap,
			dismiss,
			alignment,
		},
	);

	const [popover2, trigger2, id2] = usePopover<
		HTMLElement,
		HTMLElement
	>({
		position,
		gap,
		dismiss,
		alignment,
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
						style={closeButtonStyle}
						popovertarget={id}
					>
						X
					</Button>
					Lorem ipsum dolor sit amet, consectetur adipiscing
					elit,
				</article>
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
					Lorem ipsum dolor sit amet, consectetur adipiscing
					elit,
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
Default.argTypes = {
	gap: {
		description: 'The gap between the popover and the trigger.',
		control: 'number',
		defaultValue: 5,
		table: {
			type: { summary: 'number' },
			defaultValue: { summary: 5 },
		},
	},
	position: {
		description:
			'The position of the popover relative to the trigger.',
		control: 'select',
		options: ['top', 'bottom', 'left', 'right'],
		table: {
			type: { summary: 'select' },
			defaultValue: { summary: 'bottom' },
		},
	},
	mobilePosition: {
		description:
			'The position of the popover relative to the trigger, mobile only (defaults to `position`).',
		control: 'select',
		options: ['top', 'bottom', 'left', 'right'],
		table: {
			type: { summary: 'select' },
			defaultValue: { summary: 'bottom' },
		},
	},
	alignment: {
		description:
			'The alignment of the popover relative to the trigger.',
		control: 'select',
		options: ['start', 'center', 'end'],
		table: {
			type: { summary: 'select' },
			defaultValue: { summary: 'center' },
		},
	},
	mobileAlignment: {
		description:
			'The alignment of the popover relative to the trigger, mobile only (defaults to `alignment`).',
		control: 'select',
		options: ['start', 'center', 'end'],
		table: {
			type: { summary: 'select' },
			defaultValue: { summary: 'center' },
		},
	},
	dismiss: {
		description: 'The dismiss behavior of the popover.',
		control: 'select',
		options: ['manual', 'auto'],
		table: {
			type: { summary: 'select' },
			defaultValue: { summary: 'auto' },
		},
	},
};
