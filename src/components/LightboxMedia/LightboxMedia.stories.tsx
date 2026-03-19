import React, { useState } from 'react';
import { StoryFn, Meta } from '@storybook/react-webpack5';
import LightboxMedia from './LightboxMedia';
import LightboxButton from '../LightboxButton';
import { LightboxSliderProps } from '../LightboxSlider';
import { LightboxVideoProps } from '../LightboxVideo';
import { LightboxImageProps } from './LightboxImage';
import Image from '../Image';
import {
	mediaGallery,
	lodging,
	restaurant,
	attraction,
	video,
	slide,
	tour,
	mediaGalleryTall,
} from '../../utils/test-data';
import { getAssetUrl } from '../../utils/utils';

export type DemoProps = {
	type: 'slider' | 'video' | 'image';
	media:
		| LightboxSliderProps
		| LightboxVideoProps
		| LightboxImageProps;
};

const Demo = ({
	type = 'image',
	media = { id: '1', defaultSource: { url: '' } },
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
					<h5>{`Click me, I'm a LightboxMedia ${type} component`}</h5>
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
			<LightboxMedia
				isOpen={lightBoxOpen}
				setIsOpen={setLightBoxOpen}
				type={type}
				media={media}
			/>
		</>
	);
};

export default {
	title: 'Widgets/Lightbox/Lightbox Media',
	component: LightboxMedia,
} as Meta<typeof LightboxMedia>;

const Template: StoryFn<DemoProps> = (args) => <Demo {...args} />;

export const WithSingleImage = Template.bind({});
WithSingleImage.args = {
	type: 'image',
	media: {
		id: '1',
		defaultSource: {
			url: getAssetUrl({ asset: mediaGallery.asset }),
		},
		credit: mediaGallery.credit,
		caption: 'Test caption',
	},
};

export const WithSingleTallImage = Template.bind({});
WithSingleTallImage.args = {
	type: 'image',
	media: {
		id: '1',
		defaultSource: {
			url: getAssetUrl({ asset: mediaGalleryTall.asset }),
		},
		credit: mediaGalleryTall.credit,
		caption: 'Test caption',
	},
};

export const WithSingleVideo = Template.bind({});
WithSingleVideo.args = {
	type: 'video',
	media: {
		source: 'https://youtu.be/UYvYYGDJ8Ko',
		caption: 'Test caption',
		isOpen: true,
	},
};

export const WithSlider = Template.bind({});
const sliderItems = [
	slide,
	lodging,
	restaurant,
	attraction,
	video,
	tour,
	mediaGallery,
	mediaGalleryTall,
];
const mappedSliderItems = sliderItems.map((item) => ({
	_id: item._id,
	source: getAssetUrl({ asset: item.asset, isVideo: true }),
	type: item.asset.type,
	defaultImage: getAssetUrl({ asset: item.asset }),
	caption: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
	credit: item.credit,
}));

WithSlider.args = {
	type: 'slider',
	media: {
		items: mappedSliderItems,
		showDots: false,
		isOpen: true,
	},
};
