import React, { useRef, useState } from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import NavigationSearch, {
	type NavigationSearchProps,
} from './NavigationSearch';
import { Text } from '../Text';
import Button from '../Button';

export default {
	title: 'Widgets/Navigation Search',
	component: NavigationSearch,
} as Meta<typeof NavigationSearch>;

const Template: StoryFn<NavigationSearchProps> = (
	args: NavigationSearchProps,
) => {
	const [inputValue, setInputValue] = useState<string>('');
	const inputRef = useRef<HTMLInputElement | null>(null);

	function readValue() {
		if (!inputRef?.current) return;

		const { value } = inputRef.current as HTMLInputElement;

		if (!value) {
			setInputValue('');
			return;
		}

		setInputValue(`input value: ${value}`);
	}

	function handleFormSubmit(event: React.FormEvent<HTMLFormElement>) {
		event.preventDefault();
		readValue();
	}

	return (
		<div
			style={{
				minHeight: '11rem',
			}}
		>
			{!!inputValue && <Text>{inputValue}</Text>}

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
Default.argTypes = {
	searchInputRef: { control: false },
};
