import React, { useState } from 'react';
import { Story, Meta } from '@storybook/react';
import Lightbox from '../Lightbox';
import LightboxSlider from './LightboxSlider';
import Image from '../Image';
import {
	accommodation,
	restaurant,
	attraction,
	video,
	event,
	tour
} from '../../utils/test-data';
import { DataType } from '../../types/data-types';

export type DemoProps = {
	items?: DataType[];
};

const Demo = ({ items }: DemoProps) => {
	const [lightBoxOpen, setLightBoxOpen] = useState(false);

	if (items === undefined) {
		return (
			<div>No items to show.</div>
		);
	}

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
				<h5>{`Click me, I'm a LightboxSlider`}</h5>
				<Image
					onClick={() => setLightBoxOpen(true)}
					defaultSource={{
						imageUrl: items[0].asset.thumbnail,
					}}
					style={{ cursor: 'pointer' }}
				/>
			</div>
			<Lightbox
				isOpen={lightBoxOpen}
				setIsOpen={setLightBoxOpen}
			>
				<LightboxSlider
					items={items.map((item) => ({
						_id: item._id,
						source:
							item.asset.videourl || item.asset.thumbnail,
						type: item.asset.type,
						caption:
							'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
					}))}
				/>
			</Lightbox>
		</>
	);
};

const meta: Meta = {
	title: 'Components/UI/Patterns/LightboxSlider',
	component: Demo,
	parameters: {
		docs: {
			description: {
				component:
					'LightboxSlider is for displaying any supplied children as a slider inside of a Lightbox component. The slider is toggled visible on click of a specified button.',
			},
		},
	},
};

export default meta;

const Template: Story = (args) => <Demo {...args} />;
export const StandardWithImages = Template.bind({});
StandardWithImages.args = {
	items: [accommodation, restaurant, attraction],
};

export const StandardWithVideo = Template.bind({});
StandardWithVideo.args = {
	items: [video, event, tour],
};