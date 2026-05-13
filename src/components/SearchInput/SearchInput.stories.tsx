import React, { useState } from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import SearchInput, { type SearchInputProps } from './SearchInput';

export default {
	title: 'UI Controls/Inputs/Search',
	component: SearchInput,
} as Meta<typeof SearchInput>;

const Template: StoryFn<typeof SearchInput> = (
	args: SearchInputProps,
) => <SearchInput {...args} />;

export const Search = Template.bind({});
Search.args = {
	label: 'This is a label',
	name: 'text-input-example',
	id: 'text-input-example',
	hint: 'This is a hint.',
	placeholder: 'This is placeholder text',
	labelHidden: false,
	value: 'default value',
	autoComplete: 'off',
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
		description:
			'The value of the search input (if this value changes after render, the input will update to the new value)',
		type: { name: 'string', required: false },
		table: {
			type: {
				summary: 'string',
			},
		},
	},
	defaultValue: {
		description:
			'The initial value of the search input (if this value changes after render, the input will __NOT__ update)',
		type: { name: 'string', required: false },
		table: {
			type: {
				summary: 'string',
			},
		},
	},
};

const SearchWithSubmitTemplate: StoryFn<typeof SearchInput> = (
	args: SearchInputProps,
) => {
	const [submittedValue, setSubmittedValue] = useState<string | null>(
		null,
	);
	const { name } = args;
	return (
		<div>
			<form
				role='search'
				onSubmit={(e) => {
					e.preventDefault();
					const data = new FormData(e.currentTarget);
					setSubmittedValue(data.get(name) as string);
				}}
			>
				<SearchInput {...args} />
			</form>
			{submittedValue !== null && (
				<p style={{ marginTop: '1rem' }}>
					Submitted:{' '}
					<strong>{submittedValue || '(empty)'}</strong>
				</p>
			)}
		</div>
	);
};

export const SearchWithSubmitButton = SearchWithSubmitTemplate.bind({});
SearchWithSubmitButton.args = {
	label: 'Search',
	name: 'search-with-submit',
	id: 'search-with-submit',
	placeholder: 'Enter a search term…',
	showSearchSubmitButton: true,
	autoComplete: 'off',
};
