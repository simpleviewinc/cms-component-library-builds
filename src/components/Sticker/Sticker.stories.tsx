import React from 'react';
import { Meta, StoryFn } from '@storybook/react';

import Sticker from './Sticker';

export default {
	title: 'Components/UI/Elements/Sticker',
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
		appearance: 'regular',
		name: 'tree-palm',
	},
	endIcon: {
		appearance: 'regular',
		name: 'tree-palm',
	},
};
