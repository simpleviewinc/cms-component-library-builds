import React, { useState } from 'react';
import { StoryFn, Meta } from '@storybook/react-webpack5';
import Lightbox from '../Lightbox';
import LightboxButton from '../LightboxButton';
import LightboxSlider from './LightboxSlider';
import Image from '../Image';
import {
	lodging,
	restaurant,
	attraction,
	video,
	event,
	tour,
	mediaGalleryTall,
} from '../../utils/test-data';
import { DataType } from '../../types/data-types';
import { getAssetUrl } from '../../utils/utils';

export type DemoProps = {
	items?: DataType[];
	showDots?: boolean;
};

const Demo = ({ items, showDots = false }: DemoProps) => {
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
							url: getAssetUrl({
								asset: items[0].asset,
							}),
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
						source: getAssetUrl({
							asset: item.asset,
							isVideo: true,
						}),
						type: item.asset.type,
						defaultImage: getAssetUrl({
							asset: item.asset,
						}),
						caption: item.description || item.teaser,
						credit: item.credit,
					}))}
				/>
			</Lightbox>
		</>
	);
};

export default {
	title: 'Widgets/Lightbox/Lightbox Slider',
	component: LightboxSlider,
} as Meta<typeof LightboxSlider>;

const Template: StoryFn = (args) => <Demo {...args} />;
export const StandardWithImages = Template.bind({});
StandardWithImages.args = {
	items: [lodging, restaurant, attraction, mediaGalleryTall],
	showDots: false,
};

export const StandardWithVideo = Template.bind({});
StandardWithVideo.args = {
	items: [video, event, tour, mediaGalleryTall],
	showDots: false,
};

export const StandardWithVideoDots = Template.bind({});

StandardWithVideoDots.args = {
	items: [video, lodging, restaurant, event, tour, mediaGalleryTall],
	showDots: true,
};
