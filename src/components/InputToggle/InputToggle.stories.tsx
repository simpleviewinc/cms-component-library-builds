import React, { useEffect, useState } from 'react';
import { Meta, StoryFn } from '@storybook/react';
import InputToggle, { InputToggleProps } from './InputToggle';

export default {
	title: 'UI Controls/Inputs/Toggle Switch',
	component: InputToggle,
} as Meta<typeof InputToggle>;

const FoundationsTemplate: StoryFn<typeof InputToggle> = (args) => {
	// Allows initialState to update state when UI controls used in Storybook purposes
	const { defaultChecked } = { ...args };
	const [count, setCount] = useState(0);
	useEffect(() => {
		setCount((prev) => prev + 1);
	}, [defaultChecked]);

	return (
		<InputToggle
			key={count}
			{...args}
		/>
	);
};

export const Standard = FoundationsTemplate.bind({});
Standard.args = {
	id: 'test',
	name: 'remember-user',
	label: 'Remember me',
	hint: 'Save my login details for next time.',
	variant: 'sm',
	disabled: false,
	defaultChecked: false,
};

Standard.argTypes = {
	id: {
		description: 'Sets the unique id of the toggle.',
		table: {
			type: {
				summary: 'string',
			},
		},
	},
	name: {
		description: 'Sets the name of the toggle.',
		type: { name: 'string', required: true },
		table: {
			type: {
				summary: 'string',
			},
		},
	},
	disabled: {
		description:
			'Boolean to disable the user interacting with the toggle.',
		table: {
			type: {
				summary: 'boolean',
			},
		},
	},
};

type LEOFilterBase<
	UIControl = unknown,
	ControlProps = unknown,
	DataType = unknown,
> = ControlProps & {
	uiControl: UIControl;
	title?: string;
	value?: DataType;
	onChange?: (
		value: DataType,
	) => void | React.Dispatch<React.SetStateAction<DataType>>;
};

type LEOFilterToggle = LEOFilterBase<
	'toggle',
	Omit<InputToggleProps, 'value' | 'onChange' | 'defaultChecked'>,
	boolean
>;

const FunctionalTemplate: StoryFn<LEOFilterToggle> = ({
	uiControl: _uiControl,
	title: _title,
	value,
	onChange,
	...otherProps
}: LEOFilterToggle) => {
	const props = { ...otherProps } as Omit<
		LEOFilterToggle,
		'uiControl' | 'title' | 'value' | 'onChange'
	>;
	const val = value as LEOFilterToggle['value'];
	const handler = onChange as LEOFilterToggle['onChange'];

	return (
		<InputToggle
			defaultChecked={!!val}
			onChange={(e) => {
				// eslint-disable-next-line no-console
				console.log(
					'The checked value triggered on the onChange event:',
					e.target.checked,
				);
				handler?.(!!e.target.checked);
			}}
			{...props}
		/>
	);
};
export const LEOFunction = FunctionalTemplate.bind({});
LEOFunction.args = {
	uiControl: 'toggle',
	title: 'Toggle',
	label: 'LEO Toggle',
	name: 'toggle',
	value: false,
};