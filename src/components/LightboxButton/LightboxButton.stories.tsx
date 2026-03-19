import React, { useState } from 'react';
import { StoryFn, Meta } from '@storybook/react-webpack5';
import { faImage } from '@fortawesome/pro-solid-svg-icons';
import LightboxButton, { LightboxButtonProps } from './LightboxButton';
import Lightbox from '../Lightbox';
import Image from '../Image';
import ExpandButton from '../ExpandButton';
import { mediaGallery } from '../../utils/test-data';
import { getAssetUrl } from '../../utils/utils';

const Demo = ({
	children,
	customButton,
}: Omit<LightboxButtonProps, 'isOpen' | 'setIsOpen'>) => {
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
					customButton={customButton}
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

export default {
	title: 'Widgets/Lightbox/Lightbox Button',
	component: LightboxButton,
} as Meta<typeof LightboxButton>;

const Template: StoryFn = (args) => <Demo {...args} />;
export const ImageAsButton = Template.bind({});
ImageAsButton.args = {
	children: (
		<>
			<h5>Click the text or the image to open popup.</h5>
			<Image
				id={mediaGallery.asset._id}
				defaultSource={{
					url: getAssetUrl({
						asset: mediaGallery.asset,
					}),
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

export const ButtonWithinButton = Template.bind({});
ButtonWithinButton.args = {
	customButton: <ExpandButton icon={faImage} />,
	children: '(5)',
};
