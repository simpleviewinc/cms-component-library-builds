import React, { useState } from 'react';
import { ComponentStory, ComponentMeta } from '@storybook/react';
import LightboxVideo from './LightboxVideo';
import Lightbox from '../Lightbox';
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
	const [lightBoxOpen, setLightBoxOpen] = useState(false);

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
				<h5>{`Click me, I'm a LightboxVideo`}</h5>
				<button
					style={{
						background: 'none',
						position: 'absolute',
						top: '0',
						bottom: '0',
						left: '0',
						right: '0',
						zIndex: '5',
						width: '100%',
						height: '100%',
					}}
					onClick={() => setLightBoxOpen(true)}
				/>
				<Image
					defaultSource={{
						imageUrl: mediaGallery.asset.thumbnail,
					}}
				/>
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

const meta: ComponentMeta<typeof LightboxVideo> = {
	title: 'Components/UI/Patterns/LightboxVideo',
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

const Template: ComponentStory<typeof LightboxVideo> = (args) => (
	<Demo {...args} />
);

export const Standard = Template.bind({});
Standard.args = {
	source: 'https://youtu.be/UYvYYGDJ8Ko',
	caption: 'Test caption',
};
