import React, { useState } from 'react';
import { StoryFn, Meta } from '@storybook/react';
import Lightbox from './Lightbox';
import LightboxButton from '../LightboxButton';
import Image from '../Image';
import { Text } from '../Text';
import { mediaGallery } from '../../utils/test-data';
import { SVComponentWithChildren } from '../../types/shared';

const Demo = ({ children }: SVComponentWithChildren) => {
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
					<h5>{`Click me, I'm a Lightbox`}</h5>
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
				{children}
			</Lightbox>
		</>
	);
};

export default {
	title: 'Widgets/Lightbox/Lightbox',
	component: Lightbox,
} as Meta<typeof Lightbox>;

const Template: StoryFn = (args) => <Demo {...args} />;
export const WithSingleImage = Template.bind({});
WithSingleImage.args = {
	children: (
		<div>
			<Image
				id={mediaGallery.asset._id}
				defaultSource={{
					imageUrl: mediaGallery.asset.thumbnail,
				}}
				altText={mediaGallery.asset.altText}
			/>
			<Text
				variant='textSm'
				style={{ color: 'white' }}
			>
				This is custom styling as it is taking the children
				components that have been passed and are rendering them
				exactly. Please use the LightboxMedia component for a
				styled, yet customizable experience.
			</Text>
		</div>
	),
};
