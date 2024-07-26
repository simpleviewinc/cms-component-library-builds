import React, { useRef } from 'react';
import { Meta, StoryFn } from '@storybook/react';
import NavigationSearch, {
	type NavigationSearchProps,
} from './NavigationSearch';
import Button from '../Button';

type NavigationSearchStoryArgs = Omit<
	NavigationSearchProps,
	'searchInputRef'
>;

export default {
	title: 'Widgets/Navigation Search',
	component: NavigationSearch,
} as Meta<typeof NavigationSearch>;

const Template: StoryFn<NavigationSearchStoryArgs> = (
	args: NavigationSearchStoryArgs,
) => {
	const inputRef = useRef<HTMLInputElement | null>(null);

	function readValue() {
		// eslint-disable-next-line no-alert
		alert(`search input value: ${inputRef?.current?.value}`);
	}

	function handleFormSubmit(event: React.FormEvent<HTMLFormElement>) {
		event.preventDefault();
		readValue();
	}

	return (
		<div
			style={{
				minHeight: '9.625rem',
			}}
		>
			<form
				onSubmit={handleFormSubmit}
				style={
					{
						'--nav-search-space-bottom':
							'calc(var(--space-5) + 0.40625rem)',
						'--nav-search-space-right': '10.5625rem',
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'end',
						gap: 'var(--space-4)',
						width: '100%',
						maxWidth: '26rem',
						padding: 'var(--space-5)',
						background: 'var(--brand-600)',
					} as React.CSSProperties
				}
			>
				<NavigationSearch
					searchInputRef={inputRef}
					{...args}
				/>

				<Button
					onClick={readValue}
					variant='primaryWhite'
					type='submit'
				>
					Get Input Value
				</Button>
			</form>
		</div>
	);
};

export const Default = Template.bind({});
Default.args = {};
