import React, { useState } from 'react';
import { StoryFn, Meta } from '@storybook/react';
import LightboxMedia, { LightboxImageProps } from './LightboxMedia';
import { LightboxSliderProps } from '../LightboxSlider';
import { LightboxVideoProps } from '../LightboxVideo';
import Image from '../Image';
import {
	mediaGallery,
	accommodation,
	restaurant,
	attraction,
	video,
	tour,
} from '../../utils/test-data';

export type DemoProps = {
	type: 'slider' | 'video' | 'image';
	media:
		| LightboxSliderProps
		| LightboxVideoProps
		| LightboxImageProps;
};

const Demo = ({
	type = 'image',
	media = { id: '1', defaultSource: { imageUrl: '' } },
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
				<h5>{`Click me, I'm a LightboxMedia ${type} component`}</h5>
				<Image
					id={mediaGallery.asset._id}
					onClick={() => setLightBoxOpen(true)}
					tabIndex={0}
					onKeyDown={(event) =>
						(event.key === 'Enter' ||
							event.key === 'Space') &&
						setLightBoxOpen(true)
					}
					defaultSource={{
						imageUrl: mediaGallery.asset.thumbnail,
					}}
				/>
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

const meta: Meta = {
	title: 'Widgets/Lightbox Media',
	component: LightboxMedia,
	parameters: {
		docs: {
			description: {
				component:
					'LightboxMedia is for displaying a Lightbox of the LightboxSlider, LightboxVideo, or other Lightbox formats.',
			},
		},
	},
};

export default meta;

const Template: StoryFn<DemoProps> = (args) => <Demo {...args} />;

export const WithSingleImage = Template.bind({});
WithSingleImage.args = {
	type: 'image',
	media: {
		id: '1',
		defaultSource: { imageUrl: mediaGallery.asset.thumbnail },
		credit: mediaGallery.credit,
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
	accommodation,
	restaurant,
	attraction,
	video,
	tour,
	mediaGallery,
];
const mappedSliderItems = sliderItems.map((item) => ({
	_id: item._id,
	source: item.asset.videourl || item.asset.thumbnail,
	type: item.asset.type,
	defaultImage: item.asset.thumbnail,
	caption: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
}));

WithSlider.args = {
	type: 'slider',
	media: {
		items: mappedSliderItems,
		showDots: true,
		isOpen: true,
	},
};
