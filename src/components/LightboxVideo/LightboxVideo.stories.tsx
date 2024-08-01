import React, { useState } from 'react';
import { StoryFn, Meta } from '@storybook/react';
import LightboxVideo from './LightboxVideo';
import Lightbox from '../Lightbox';
import LightboxButton from '../LightboxButton';
import Image from '../Image';
import { mediaGallery } from '../../utils/test-data';

export type DemoProps = {
	source: string;
	caption?: string;
	isPlaying?: boolean;
};

const Demo = ({
	source,
	caption = '',
	isPlaying = false,
}: DemoProps) => {
	const [lightBoxOpen, setLightBoxOpen] = useState<
		boolean | boolean[]
	>(false);

	return (
		<>
			<div
				style={{
					position: 'relative',
					width: '50%',
					height: '50%',
					margin: '5%',
				}}
			>
				<LightboxButton
					isOpen={lightBoxOpen}
					setIsOpen={setLightBoxOpen}
				>
					<h5>{`Click me, I'm a LightboxVideo`}</h5>
					<Image
						id={mediaGallery.asset._id}
						defaultSource={{
							imageUrl: mediaGallery.asset.thumbnail,
						}}
					/>
				</LightboxButton>
			</div>
			<Lightbox
				isOpen={lightBoxOpen}
				setIsOpen={setLightBoxOpen}
			>
				<LightboxVideo
					source={source}
					caption={caption}
					isPlaying={isPlaying}
					isOpen={lightBoxOpen}
				/>
			</Lightbox>
		</>
	);
};

const meta: Meta<typeof LightboxVideo> = {
	title: 'Widgets/Lightbox Video',
	component: LightboxVideo,
	parameters: {
		docs: {
			description: {
				component:
					'LightboxVideo is for displaying a supplied video inside of a Lightbox',
			},
		},
	},
};

export default meta;

const Template: StoryFn<typeof LightboxVideo> = (args) => (
	<Demo {...args} />
);

export const Standard = Template.bind({});
Standard.args = {
	source: 'https://youtu.be/UYvYYGDJ8Ko',
	caption: 'Test caption',
};
