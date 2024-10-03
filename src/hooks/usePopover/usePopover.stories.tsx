import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import usePopover, { PopoverArgs } from './usePopover';
import { SVComponentWithChildren } from '../../types/shared';

const description = `
This is a hook that uses the Popover API to create
a floating element that can be toggled by a button.

**Note:** The default settings position the floating element centered under the button
that opened it, this may cause the floating element to be cut off of the viewport if the
button is not centered or lacks sufficient padding. If you need to position the floating
element to the start or end of the button, you can use the \`alignment\` setting of the
\`placement\` prop.

## Placements

The hook accepts an object or an array of objects for the \`placement\` prop.
Each placement object has a required \`anchor\` property, and additional properties
that depend on the \`anchor\`.

**Note:** You should always include one \`placement\` object with no \`breakpoint\`
to set the default placement for the floating element when the viewport width is below
the lowest breakpoint.

- \`anchor\`: Whether the floating element should be positioned relative to the button or the viewport.
	- \`relative\`: Positions the floating element relative to the button.
	- \`viewport\`: Positions the floating element relative to the viewport.
- \`position\`: The position of the floating element (works with \`relative\` anchor only).
	- \`top\`: Positions the floating element above the button.
	- \`bottom\`: Positions the floating element below the button.
	- \`left\`: Positions the floating element to the left of the button.
	- \`right\`: Positions the floating element to the right of the button.
- \`alignment\`: The alignment of the floating element (works with \`relative\` anchor only).
	- \`start\`: Aligns the floating element to the start of the button.
	- \`center\`: Aligns the floating element to the center of the button.
	- \`end\`: Aligns the floating element to the end of the button.
- \`block\`: The block alignment of the floating element (works with \`viewport\` anchor only).
	- \`start\`: Aligns the floating element to the start of the viewport.
	- \`center\`: Aligns the floating element to the center of the viewport.
	- \`end\`: Aligns the floating element to the end of the viewport.
	- \`relative\`: Positions the floating element below the button.
- \`inline\`: The inline alignment of the floating element (works with \`viewport\` anchor only).
	- \`start\`: Aligns the floating element to the start of the viewport.
	- \`center\`: Aligns the floating element to the center of the viewport.
	- \`end\`: Aligns the floating element to the end of the viewport.
- \`gap\`: The gap between the floating element and the anchor, or the gap between the floating element and the edges of the viewport.
- \`breakpoint\`: The breakpoint at which the placement applies in EM units (\`min-width\`).

For example, the following placement array will position the floating element
in the center of the viewport below 600px (37.5 em), and align it centered
under the button above 600px:

\`\`\`tsx
[
	{
		anchor: 'viewport',
		block: 'center',
		inline: 'center',
	},
	{
		anchor: 'relative',
		position: 'bottom',
		alignment: 'center',
		gap: 5,
		breakpoint: 37.5,
	},
]
\`\`\`

## Usage

The hook returns an array of \`popover\`, \`trigger\`, \`PopoverStyles\`, and \`id\`:

- \`popover\`: The props for the floating element.
- \`trigger\`: The props for the trigger button to toggle the floating element.
- \`PopoverStyles\`: A React component containing the styles for the floating element.
	- The styles should be placed in the JSX near the element receiving the \`popover\` props (see the "Show code" button on the demo below for an example).
- \`id\`: The ID of the floating element.
`;

type HTMLButtonPopover = {
	popovertarget?: string;
} & SVComponentWithChildren &
	React.ButtonHTMLAttributes<HTMLButtonElement>;

const Button: React.FC<HTMLButtonPopover> = ({ ...props }) => {
	return <button {...props} />;
};

export const Demo: StoryFn<PopoverArgs> = (args) => {
	const [popover, trigger, PopoverStyles, id] = usePopover<
		HTMLElement,
		HTMLButtonElement
	>({
		...args,
	});

	return (
		<div>
			<button {...trigger}>Toggle Popover</button>
			<PopoverStyles />
			<article
				{...popover}
				style={{
					width: '200px',
					backgroundColor: 'white',
					borderRadius: '4px',
					border: '1px solid lightgray',
					padding: '10px',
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
				Lorem ipsum dolor sit amet, consectetur adipiscing elit,
			</article>
		</div>
	);
};

const defaultPlacement: PopoverArgs['placement'] = [
	{
		anchor: 'viewport',
		block: 'relative',
		inline: 'center',
		gap: 5,
	},
	{
		anchor: 'relative',
		position: 'bottom',
		alignment: 'start',
		gap: 5,
		breakpoint: 37.5,
	},
];

Demo.args = {
	dismiss: 'auto',
	placement: defaultPlacement,
};

Demo.argTypes = {
	placement: {
		description:
			'The placement of the popover floating element (accepts an object or an array of objects).',
		control: 'object',
		type: {
			name: 'object',
			required: false,
			value: {},
		},
		defaultValue: {
			anchor: 'relative',
			position: 'bottom',
			alignment: 'center',
			gap: 5,
		},
		table: {
			type: { summary: 'object' },
			defaultValue: {
				summary: JSON.stringify({
					anchor: 'relative',
					position: 'bottom',
					alignment: 'center',
					gap: 5,
				}),
			},
		},
	},
	dismiss: {
		description:
			'The dismiss behavior of the popover, setting to `manual` disables auto dismiss.',
		control: 'select',
		options: ['manual', 'auto'],
		table: {
			type: { summary: 'select' },
			defaultValue: { summary: 'auto' },
		},
	},
};

Demo.parameters = {
	docs: {
		description: {
			component: description,
		},
		source: {
			type: 'code',
		},
	},
};

/* TODO: Remove these stories after QA is complete. */

const TestCases: StoryFn<PopoverArgs> = (args) => {
	const [popover, trigger, PopoverStyles, id] = usePopover<
		HTMLElement,
		HTMLButtonElement
	>({
		...args,
	});

	return (
		<div>
			<button {...trigger}>Toggle Popover</button>
			<PopoverStyles />
			<article
				{...popover}
				style={{
					width: '200px',
					backgroundColor: 'white',
					borderRadius: '4px',
					border: '1px solid lightgray',
					padding: '10px',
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
				Lorem ipsum dolor sit amet, consectetur adipiscing elit,
			</article>
		</div>
	);
};

export const TestCase1 = TestCases.bind({});
TestCase1.args = {
	placement: {
		anchor: 'relative',
		position: 'bottom',
		alignment: 'center',
		gap: 5,
	},
};

export const TestCase2 = TestCases.bind({});
TestCase2.args = {
	placement: {
		anchor: 'relative',
		position: 'top',
		alignment: 'start',
		gap: 2,
	},
};

export const TestCase3 = TestCases.bind({});
TestCase3.args = {
	placement: {
		anchor: 'relative',
		position: 'left',
		alignment: 'end',
		gap: 0,
	},
};

export const TestCase4 = TestCases.bind({});
TestCase4.args = {
	placement: {
		anchor: 'relative',
		position: 'right',
		alignment: 'center',
		gap: 0,
	},
};

export const TestCase5 = TestCases.bind({});
TestCase5.args = {
	placement: {
		anchor: 'viewport',
		block: 'start',
		inline: 'start',
		gap: 0,
	},
};

export const TestCase6 = TestCases.bind({});
TestCase6.args = {
	placement: {
		anchor: 'viewport',
		block: 'center',
		inline: 'center',
		gap: 0,
	},
};

export const TestCase7 = TestCases.bind({});
TestCase7.args = {
	placement: {
		anchor: 'viewport',
		block: 'end',
		inline: 'end',
		gap: 0,
	},
};

export const TestCase8 = TestCases.bind({});
TestCase8.args = {
	placement: {
		anchor: 'viewport',
		block: 'relative',
		inline: 'center',
		gap: 0,
	},
};

export const TestCase9 = TestCases.bind({});
TestCase9.args = {
	placement: [
		{
			anchor: 'viewport',
			block: 'center',
			inline: 'center',
		},
		{
			anchor: 'relative',
			position: 'bottom',
			alignment: 'center',
			gap: 5,
			breakpoint: 37.5,
		},
		{
			anchor: 'viewport',
			block: 'end',
			inline: 'center',
			gap: 5,
			breakpoint: 62.5,
		},
	],
};

/* TODO: Remove these stories after QA is complete. */

export default {
	title: 'Hooks/Use Popover',
	component: Demo,
	parameters: {
		docs: {
			description: {
				component: description,
			},
		},
	},
} as Meta<typeof Demo>;
