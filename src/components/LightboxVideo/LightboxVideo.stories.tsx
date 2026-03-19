import React, { useState } from 'react';
import { StoryFn, Meta } from '@storybook/react-webpack5';
import LightboxVideo from './LightboxVideo';
import Lightbox from '../Lightbox';
import LightboxButton from '../LightboxButton';
import Image from '../Image';
import { mediaGallery } from '../../utils/test-data';
import { getAssetUrl } from '../../utils/utils';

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
							url: getAssetUrl({
								asset: mediaGallery.asset,
							}),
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

export default {
	title: 'Widgets/Lightbox/Lightbox Video',
	component: LightboxVideo,
} as Meta<typeof LightboxVideo>;

const Template: StoryFn<typeof LightboxVideo> = (args) => (
	<Demo {...args} />
);

export const Standard = Template.bind({});
Standard.args = {
	source: 'https://youtu.be/UYvYYGDJ8Ko',
	caption: 'Test caption',
};
