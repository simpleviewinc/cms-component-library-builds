import React, { useState } from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import useOnClickOutside from './useOnClickOutside';

const Demo = () => {
	const ref = React.useRef<HTMLDialogElement | null>(null);
	const btnRef = React.useRef<HTMLButtonElement>(null);
	const [open, setOpen] = useState(false);

	useOnClickOutside(ref, (event) => {
		const target = event.target as Node;

		if (!btnRef.current || !btnRef.current.contains(target)) {
			if (open) {
				setOpen(false);
			}
		}
	});

	return (
		<div>
			<dialog
				ref={ref}
				open={open}
			>
				Click outside me to close
			</dialog>
			<button
				ref={btnRef}
				onClick={() => setOpen((state) => !state)}
			>
				Open Dialog
			</button>
		</div>
	);
};

export default {
	title: 'Hooks/Use On Click Outside',
	component: Demo,
} as Meta<typeof Demo>;

const Template: StoryFn = () => <Demo />;
export const Default = Template.bind({});
Default.args = {};
