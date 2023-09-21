import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import Video from './Video';
import { VideoProps } from './VideoPlayer';

export default {
	title: 'Components/UI/Patterns/Video',
	component: Video,
} as ComponentMeta<typeof Video>;

const videos = {
	youtube: 'https://youtu.be/UYvYYGDJ8Ko',
	vimeo: 'https://vimeo.com/715674077',
	mp4: 'https://cdn.glitch.me/cf562e80-be8c-4e9a-9127-9c9274ecf553%2FSimpleview%202014%20Overview.mp4',
	loop: 'https://vimeo.com/674583355',
};
const thumbnail =
	'https://assets.simpleviewinc.com/simpleview/image/upload/v1/clients/base/spenser_sembrat_wBDbN6djuUU_unsplash_cda683ae-568b-457a-83ed-099dffc1c6f1.jpg';

const Template: ComponentStory<typeof Video> = (args: VideoProps) => {
	return (
		<Video
			{...args}
			style={{ maxWidth: '640px' }}
		/>
	);
};

export const Youtube = Template.bind({});
Youtube.args = {
	source: videos.youtube,
};

export const Vimeo = Template.bind({});
Vimeo.args = {
	source: videos.vimeo,
};

export const MPEG4 = Template.bind({});
MPEG4.args = {
	source: videos.mp4,
};

export const AutoplayLoop = Template.bind({});
AutoplayLoop.args = {
	source: videos.loop,
	loop: true,
	autoplay: true,
};

export const HasPoster = Template.bind({});
HasPoster.args = {
	source: videos.youtube,
	thumbnail,
};

export const NoControls = Template.bind({});
NoControls.args = {
	source: videos.youtube,
	controls: false,
};
