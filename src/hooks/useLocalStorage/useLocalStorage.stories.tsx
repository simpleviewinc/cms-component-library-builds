import React from 'react';
import { Meta } from '@storybook/react-webpack5';
import useLocalStorage from './useLocalStorage';

const description = `
A React hook that provides a Next.js safe
interface to the \`localStorage\` API.

It uses \`useState\` under the hood to store the value in
memory, and \`useLayoutEffect\` to keep \`localStorage\`
and state in sync across re-renders.

## Usage

The API is very similar to \`useState\`, with the exception
of parameters, which are passed as an object.

Parameters (object):
- \`key\`: The key to use when accessing \`localStorage\`, it is important that the key is unique so as not to overwrite existing values.
- \`defaultValue\`: The default value to use if the key is not found in \`localStorage\`.

Returns (array):
- \`value\`: The current value of the key in \`localStorage\` and state.
- \`setValue\`: A function that can be used to update the value of the key in \`localStorage\` and state.

## Serialization

The \`useLocalStorage\` hook will automatically serialise and deserialise
values to and from \`localStorage\` using \`JSON.stringify\` and
\`JSON.parse\`, there is no need to do this manually.
`;

export const Demo = () => {
	const [options, setOptions] = useLocalStorage<{
		enabled: boolean;
		color: string;
		size: string;
	}>({
		key: 'useLocalStorage_demo_options',
		defaultValue: {
			enabled: false,
			color: 'red',
			size: 'large',
		},
	});

	function toggleEnabled() {
		setOptions((prev) => ({
			...prev,
			enabled: !prev.enabled,
		}));
	}

	function toggleColor() {
		setOptions((prev) => ({
			...prev,
			color: prev.color === 'red' ? 'blue' : 'red',
		}));
	}

	function toggleSize() {
		setOptions((prev) => ({
			...prev,
			size: prev.size === 'large' ? 'small' : 'large',
		}));
	}

	return (
		<div>
			<p>Current Toggle State: {options.enabled.toString()}</p>
			<p>Current Color State: {options.color}</p>
			<p>Current Size State: {options.size}</p>
			<div style={{ display: 'flex', gap: '0.5rem' }}>
				<button onClick={toggleEnabled}>Toggle State</button>
				<button onClick={toggleColor}>Toggle Color</button>
				<button onClick={toggleSize}>Toggle Size</button>
			</div>
		</div>
	);
};

Demo.parameters = {
	docs: {
		description: {
			component: description,
		},
	},
};

export default {
	title: 'Hooks/Use Local Storage',
	component: Demo,
} as Meta<typeof Demo>;
