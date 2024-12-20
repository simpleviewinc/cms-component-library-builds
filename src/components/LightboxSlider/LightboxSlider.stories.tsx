import React, { useState } from 'react';
import { StoryFn, Meta } from '@storybook/react';
import Lightbox from '../Lightbox';
import LightboxButton from '../LightboxButton';
import LightboxSlider from './LightboxSlider';
import Image from '../Image';
import {
	accommodation,
	restaurant,
	attraction,
	video,
	event,
	tour,
} from '../../utils/test-data';
import { DataType } from '../../types/data-types';

export type DemoProps = {
	items?: DataType[];
	showDots?: boolean;
};

const Demo = ({
	items,
	showDots = false,
}: DemoProps) => {
	const [lightBoxOpen, setLightBoxOpen] = useState<
		boolean | boolean[]
	>(false);

	if (items === undefined) {
		return <div>No items to show.</div>;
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
				<LightboxButton
					isOpen={lightBoxOpen}
					setIsOpen={setLightBoxOpen}
				>
					<h5>{`Click me, I'm a LightboxSlider`}</h5>
					<Image
						id={items[0].asset._id}
						defaultSource={{
							imageUrl: items[0].asset.thumbnail,
						}}
					/>
				</LightboxButton>
			</div>
			<Lightbox
				isOpen={lightBoxOpen}
				setIsOpen={setLightBoxOpen}
			>
				<LightboxSlider
					isOpen={lightBoxOpen}
					showDots={showDots}
					items={items.map((item) => ({
						_id: item._id,
						source:
							item.asset.videourl || item.asset.thumbnail,
						type: item.asset.type,
						defaultImage: item.asset.thumbnail,
						caption: item.description || item.teaser,
						credit: item.credit,
					}))}
				/>
			</Lightbox>
		</>
	);
};

const meta: Meta = {
	title: 'Widgets/Lightbox Slider',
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

const Template: StoryFn = (args) => <Demo {...args} />;
export const StandardWithImages = Template.bind({});
StandardWithImages.args = {
	items: [accommodation, restaurant, attraction],
	showDots: false,
};

export const StandardWithVideo = Template.bind({});
StandardWithVideo.args = {
	items: [video, event, tour],
	showDots: false,
};

export const StandardWithVideoDots = Template.bind({});

StandardWithVideoDots.args = {
	items: [video, accommodation, restaurant, event, tour],
	showDots: true,
};
