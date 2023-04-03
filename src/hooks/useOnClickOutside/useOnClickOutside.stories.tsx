import React, { useState } from 'react';
import { Meta, Story } from '@storybook/react';
import useOnClickOutside from './useOnClickOutside';

const Demo = () => {
	const ref = React.useRef<HTMLDialogElement>(null);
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

const meta: Meta = {
	title: 'Hooks/useOnClickOutside',
	component: Demo,
};

export default meta;

const Template: Story = () => <Demo />;
export const Default = Template.bind({});
Default.args = {};
