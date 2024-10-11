import React, { useRef } from 'react';
import { Meta, StoryFn } from '@storybook/react';
import SearchInput, { type SearchInputProps } from './SearchInput';

export default {
	title: 'UI Controls/Inputs/Search',
	component: SearchInput,
} as Meta<typeof SearchInput>;

const Template: StoryFn<typeof SearchInput> = (
	args: SearchInputProps,
) => {
	const inputRef = useRef<HTMLInputElement | null>(null);

	return (
		<SearchInput
			ref={inputRef}
			{...args}
		/>
	);
};

export const Search = Template.bind({});
Search.args = {
	label: 'This is a label',
	name: 'text-input-example',
	id: 'text-input-example',
	hint: 'This is a hint.',
	placeholder: 'This is placeholder text',
	labelHidden: false,
	value: 'default value',
};
Search.argTypes = {
	name: {
		type: { name: 'string', required: true },
	},
	label: {
		type: { name: 'string', required: true },
	},
	id: {
		description: 'The ID attribute of the input element',
		table: {
			type: {
				summary: 'string',
			},
		},
	},
	value: {
		description: 'The initial value of the search input',
		type: { name: 'string', required: false },
		table: {
			type: {
				summary: 'string',
			},
		},
	},
};

/* TODO: Delete this test story before merging! */

export const OnChangeTestStory: StoryFn<typeof SearchInput> = ({
	value: initialValue,
	...args
}: Omit<SearchInputProps, 'onChange'>) => {
	const [value, setValue] = React.useState(initialValue || '');

	return (
		<>
			<SearchInput
				{...args}
				value={initialValue}
				onChange={(e) => setValue(e.target.value)}
			/>
			<hr />
			<p>
				Value reported by <code>onChange</code> handler:{' '}
				<code>{value ? `"${value}"` : '""'}</code>
			</p>
		</>
	);
};
OnChangeTestStory.args = {
	label: 'This is a label',
	name: 'text-input-example',
	id: 'text-input-example',
	hint: 'This is a hint.',
	placeholder: 'This is placeholder text',
	labelHidden: false,
	value: 'default value',
};
OnChangeTestStory.argTypes = {
	name: {
		type: { name: 'string', required: true },
	},
	label: {
		type: { name: 'string', required: true },
	},
	id: {
		description: 'The ID attribute of the input element',
		table: {
			type: {
				summary: 'string',
			},
		},
	},
	value: {
		description: 'The initial value of the search input',
		type: { name: 'string', required: false },
		table: {
			type: {
				summary: 'string',
			},
		},
	},
};

/* TODO: Delete this test story before merging! */
