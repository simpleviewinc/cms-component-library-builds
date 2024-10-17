import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import RadioButton from '../RadioButton';
import RadioGroup, { RadioGroupProps } from './RadioGroup';

export default {
	title: 'UI Controls/Inputs/Radio Group',
	component: RadioGroup,
} as Meta<typeof RadioGroup>;

const GroupTemplate: StoryFn<typeof RadioGroup> = (
	args: RadioGroupProps,
) => {
	const { groupName, variant, defaultSelectionValue, children } =
		args;

	return (
		<RadioGroup
			groupName={groupName}
			variant={variant}
			defaultSelectionValue={defaultSelectionValue}
		>
			{children}
		</RadioGroup>
	);
};

export const Standard = GroupTemplate.bind({});
Standard.args = {
	groupName: 'remember-user',
	defaultSelectionValue: 'test2-value',
	variant: 'lg',
	children: (
		<>
			<RadioButton
				id='test1'
				value='test1-value'
				label='Remember me'
				hint='The value is "test1-value"'
			/>
			<RadioButton
				id='test2'
				value='test2-value'
				label='Remember me'
				hint='The value is "test2-value" and is the default value'
			/>
			<RadioButton
				id='test3'
				value='test3-value'
				label='Remember me'
				hint='The value is "test3-value"'
			/>
			<RadioButton
				id='test4'
				value='test4-value'
				label='Remember me'
				hint='The value is "test4-value" is disabled'
				disabled
			/>
			<RadioButton
				id='test5'
				value='test5-value'
				label='Remember me'
				hint='The value is "test5-value"'
			/>
		</>
	),
};

Standard.argTypes = {
	children: {
		type: { name: 'string', required: true },
		control: 'object',
		description:
			'The Storybook example uses a Fragment as a child, but the child does not need to be a single fragment. You can also use the Radio Buttons directly as children.',
	},
};

type LEOFilterRadioButton = {
	value?: {
		label: string;
		name: string;
		value?: boolean;
		hint?: string;
	}[];
	onChange?: (
		value: {
			label: string;
			name: string;
			value?: boolean;
			hint?: string;
		}[],
	) => void | React.Dispatch<
		React.SetStateAction<
			{
				label: string;
				name: string;
				value?: boolean;
				hint?: string;
			}[]
		>
	>;
} & Omit<RadioGroupProps, 'defaultValue'> &
	React.HTMLAttributes<HTMLDivElement>;

const FunctionalTemplate: StoryFn<LEOFilterRadioButton> = ({
	value,
	onChange,
	...otherProps
}: LEOFilterRadioButton) => {
	const props = { ...otherProps } as Omit<
		LEOFilterRadioButton,
		'value' | 'onChange' | 'defaultValue'
	>;
	const values = value as LEOFilterRadioButton['value'];
	const handler = onChange as LEOFilterRadioButton['onChange'];
	const [newValues, setNewValues] = React.useState(values || []);

	return (
		<RadioGroup
			onChange={(e) => {
				const { value: selectedValue } =
					e.target as HTMLInputElement;
				const newVals = newValues.map((val) => ({
					...val,
					value: val.name === selectedValue || false,
				}));
				setNewValues(newVals);
				// eslint-disable-next-line no-console
				console.log(
					'The new values triggered on the onChange event:',
					newVals,
				);
				handler?.(newVals);
			}}
			{...props}
		>
			{newValues?.map((item) => {
				return (
					<RadioButton
						label={item.label}
						id={item.name}
						value={item.name}
						key={item.name}
						checked={item.value}
						hint={item.hint}
					/>
				);
			})}
		</RadioGroup>
	);
};
export const LEOFunction = FunctionalTemplate.bind({});
LEOFunction.args = {
	groupName: 'radio-group',
	value: [
		{
			label: 'LEO Radio 1',
			name: 'radio-1',
			hint: 'this is a hint',
			value: false,
		},
		{
			label: 'LEO Radio 2',
			name: 'radio-2',
			hint: 'this is another hint',
			value: true,
		},
		{
			label: 'LEO Radio 3',
			name: 'radio-3',
			value: false,
		},
		{
			label: 'LEO Radio 4',
			name: 'radio-4',
			value: false,
		},
	],
};

LEOFunction.argTypes = {
	defaultSelectionValue: {
		table: {
			disable: true,
		},
	},
};
