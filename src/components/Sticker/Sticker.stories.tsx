import React from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import { faCircle } from '@fortawesome/pro-regular-svg-icons';

import Sticker from './Sticker';

export default {
	title: 'System Assets/Sticker',
	component: Sticker,
} as Meta<typeof Sticker>;

const Template: StoryFn<typeof Sticker> = (args) => {
	const { endIcon, size, colorVariant } = args;
	return (
		<div
			style={{
				display: 'flex',
				flexDirection: 'column',
				gap: '1rem',
			}}
		>
			<div>
				<Sticker {...args} />
			</div>
			<div>
				<Sticker
					title=''
					endIcon={endIcon}
					colorVariant={colorVariant}
					size={size}
				/>
			</div>
		</div>
	);
};

export const Stickers = Template.bind({});
Stickers.args = {
	title: 'Sticker',
	startIcon: {
		def: faCircle,
	},
	endIcon: {
		def: faCircle,
	},
};
