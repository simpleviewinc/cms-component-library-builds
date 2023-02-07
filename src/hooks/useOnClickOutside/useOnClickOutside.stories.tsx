import React, { useState } from 'react';
import { Meta, Story } from '@storybook/react';
import useOnClickOutside from './useOnClickOutside';

const Demo = () => {
	const ref = React.useRef<HTMLDialogElement>(null);
	const [open, setOpen] = useState(false);

	useOnClickOutside(ref, () => {
		if (open) {
			setOpen(false);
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
			<button onClick={() => setOpen(true)}>Open Dialog</button>
		</div>
	);
};

const meta: Meta = {
	title: 'useOnClickOutside',
	component: Demo,
};

export default meta;

const Template: Story = () => <Demo />;
export const Default = Template.bind({});
Default.args = {};
