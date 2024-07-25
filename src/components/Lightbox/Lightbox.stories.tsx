import React, { useState } from 'react';
import { StoryFn, Meta } from '@storybook/react';
import Lightbox from './Lightbox';
import LightboxButton from '../LightboxButton';
import Image from '../Image';
import { Text } from '../Text';
import Icon from '../Icon';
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

const meta: Meta = {
	title: 'Widgets/Lightbox',
	component: Demo,
	parameters: {
		docs: {
			description: {
				component:
					'Lightbox is for displaying any supplied children as a Lightbox on click of some arbritrary button.',
			},
		},
	},
};

export default meta;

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
			<Text variant='lightBoxCaption'>
				Lorem ipsum dolor sit amet, consectetur adipiscing elit
			</Text>
			<Text variant='lightBoxCaption'>
				<Icon
					name='camera-retro'
					appearance='regular'
					style={{ marginRight: '5px' }}
				/>
				{mediaGallery.credit}
			</Text>
		</div>
	),
};
