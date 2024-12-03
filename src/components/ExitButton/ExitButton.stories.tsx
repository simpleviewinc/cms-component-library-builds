import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import ExitButton, { type ExitButtonProps } from './ExitButton';

export default {
	title: 'UI Controls/Exit Button',
	component: ExitButton,
} as Meta<typeof ExitButton>;

const Template: StoryFn<typeof ExitButton> = (
	args: ExitButtonProps,
) => {
	return <ExitButton {...args} />;
};

export const Default = Template.bind({});
Default.args = {
	label: 'Exit',
	disabled: false,
	icon: {
		name: 'xmark',
		appearance: 'solid',
	},
};
Default.argTypes = {
	icon: {
		table: {
			defaultValue: {
				summary: JSON.stringify({
					name: 'xmark',
					appearance: 'solid',
				}),
			},
		},
	},
};
Default.parameters = {
	backgrounds: {
		default: 'dark',
	},
};

export const OnClick: StoryFn<typeof ExitButton> = ({
	onClick: _onClick,
	...args
}: ExitButtonProps) => {
	const [count, setCount] = React.useState(0);

	return (
		<div>
			<ExitButton
				onClick={() => setCount((prevCount) => prevCount + 1)}
				{...args}
			/>
			<p style={{ color: 'white', marginTop: '1rem' }}>
				Clicked {count} times
			</p>
		</div>
	);
};
OnClick.args = {
	label: 'Exit',
	disabled: false,
	icon: {
		name: 'xmark',
		appearance: 'solid',
	},
};
OnClick.argTypes = {
	icon: {
		table: {
			defaultValue: {
				summary: JSON.stringify({
					name: 'xmark',
					appearance: 'solid',
				}),
			},
		},
	},
};
OnClick.parameters = {
	docs: {
		source: {
			type: 'code',
		},
	},
	backgrounds: {
		default: 'dark',
	},
};
