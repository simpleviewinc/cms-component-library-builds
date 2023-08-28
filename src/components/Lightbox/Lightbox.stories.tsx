import React, { useState } from 'react';
import { Story, Meta } from '@storybook/react';
import Lightbox from './Lightbox';
import Image from '../Image';
import { Text } from '../Text';
import Icon from '../Icon';
import { mediaGallery } from '../../utils/test-data';
import { SVComponentWithChildren } from '../../types/shared';

const Demo = ({ children }: SVComponentWithChildren) => {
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
				<h5>{`Click me, I'm a Lightbox`}</h5>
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
					onKeyDown={(event) =>
						(event.key === 'Enter' ||
							event.key === 'Space') &&
						setLightBoxOpen(true)
					}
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
				{children}
			</Lightbox>
		</>
	);
};

const meta: Meta = {
	title: 'Components/UI/Patterns/Lightbox',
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

const Template: Story = (args) => <Demo {...args} />;
export const WithSingleImage = Template.bind({});
WithSingleImage.args = {
	children: (
		<div>
			<Image
				defaultSource={{
					imageUrl: mediaGallery.asset.thumbnail,
				}}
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
