import React, { useState } from 'react';
import { StoryFn, Meta } from '@storybook/react';
import LightboxButton from './LightboxButton';
import Lightbox from '../Lightbox';
import Image from '../Image';
import { mediaGallery } from '../../utils/test-data';
import { SVComponentWithChildren } from '../../types/shared';

const Demo = ({ children }: SVComponentWithChildren) => {
	const [isOpen, setIsOpen] = useState<boolean | boolean[]>(false);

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
					isOpen={isOpen}
					setIsOpen={setIsOpen}
				>
					{children}
				</LightboxButton>
			</div>
			<Lightbox
				isOpen={isOpen}
				setIsOpen={setIsOpen}
			>
				<h2 style={{ color: '#fff' }}>Popup opened</h2>
			</Lightbox>
		</>
	);
};

const meta: Meta = {
	title: 'Widgets/Lightbox Button',
	component: LightboxButton,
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
export const ImageAsButton = Template.bind({});
ImageAsButton.args = {
	children: (
		<>
			<h5>Click the text or the image to open popup.</h5>
			<Image
				id={mediaGallery.asset._id}
				defaultSource={{
					imageUrl: mediaGallery.asset.thumbnail,
				}}
			/>
		</>
	),
};
ImageAsButton.argTypes = {
	'aria-label': {
		table: {
			type: {
				summary: 'string',
			},
			defaultValue: {
				summary: 'Open Lightbox Popup',
			},
		},
	},
};

export const TextAsButton = Template.bind({});
TextAsButton.args = {
	children: <h5>Click the text to open popup.</h5>,
};
