import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';

import SVTag from './Tag';

export default {
	title: 'Components/UI/Elements/Tag',
	component: SVTag,
} as ComponentMeta<typeof SVTag>;

const Template: ComponentStory<typeof SVTag> = (args) => {
	return <SVTag {...args} />;
};

export const Tag = Template.bind({});
Tag.args = {
	title: 'Tag w/o link',
	variant: 'tag',
};

export const TagWithLink = Template.bind({});
TagWithLink.args = {
	title: 'Tag w/ link',
	link: {
		url: '/',
	},
	variant: 'tag',
};

export const StickerTag = Template.bind({});
StickerTag.args = {
	title: 'Sticker w/o link',
	variant: 'sticker',
};

export const StickerWithLink = Template.bind({});
StickerWithLink.args = {
	title: 'Sticker w/ link',
	link: {
		url: '/',
	},
	variant: 'sticker',
};
